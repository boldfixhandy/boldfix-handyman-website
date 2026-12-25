// Supabase Edge Function: boldfix-booking
// Deploy via Supabase Dashboard -> Edge Functions -> Deploy a new function -> Via Editor
// IMPORTANT: Turn OFF "Verify JWT" / "Enforce JWT Verification" for this public booking endpoint.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected automatically by Supabase.

const DEFAULT_ALLOWED_ORIGINS = new Set([
  'https://boldfix.et',
  'https://www.boldfix.et',
]);

const NEIGHBORHOOD_TO_SUB_CITY = new Map<string, string>([
  ['bole', 'Bole'],
  ['gerji', 'Bole'],
  ['yeka', 'Yeka'],
  ['lamberet', 'Yeka'],
  ['kotebe', 'Yeka'],
  ['megenagna', 'Yeka'],
  ['cmc', 'Yeka'],
  ['lemi kura', 'Lemi Kura'],
  ['summit', 'Lemi Kura'],
  ['ayat', 'Lemi Kura'],
  ['nifas silk-lafto', 'Nifas Silk-Lafto'],
  ['nifas silk', 'Nifas Silk-Lafto'],
  ['old airport', 'Nifas Silk-Lafto'],
  ['sarbet', 'Nifas Silk-Lafto'],
  ['bisrate gabriel', 'Nifas Silk-Lafto'],
  ['lebu', 'Nifas Silk-Lafto'],
  ['kirkos', 'Kirkos'],
  ['kazanchis', 'Kirkos'],
  ['arada', 'Arada'],
  ['piassa', 'Arada'],
  ['lideta', 'Lideta'],
  ['gulele', 'Gulele'],
  ['kolfe keranio', 'Kolfe Keranio'],
  ['addis ketema', 'Addis Ketema'],
  ['akaky kaliti', 'Akaky Kaliti'],
  ['akaki kality', 'Akaky Kaliti'],
]);

const TIME_WINDOW_MAP = new Map<string, string>([
  ['Morning (8:30 AM – 12:00 PM)', '08:30 AM - 12:00 PM'],
  ['Morning (8:30 AM - 12:00 PM)', '08:30 AM - 12:00 PM'],
  ['Afternoon (12:30 PM – 4:30 PM)', '12:30 PM - 04:30 PM'],
  ['Afternoon (12:30 PM - 4:30 PM)', '12:30 PM - 04:30 PM'],
  ['Late Afternoon (4:30 PM – 6:00 PM)', '04:30 PM - 06:00 PM'],
  ['Late Afternoon (4:30 PM - 6:00 PM)', '04:30 PM - 06:00 PM'],
]);

// Best-effort in-memory rate limit (5 requests per 10 minutes per IP per isolate)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = rateBuckets.get(key);
  if (!existing || now >= existing.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (existing.count >= RATE_MAX) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function getCorsHeaders(origin: string | null): Record<string, string> {
  const extraOrigin = (Deno.env.get('ALLOWED_ORIGIN') || '').trim();
  const allowed =
    origin && (DEFAULT_ALLOWED_ORIGINS.has(origin) || (extraOrigin && origin === extraOrigin))
      ? origin
      : 'https://boldfix.et';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function normalizeEthiopianPhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  if (cleaned.startsWith('+251') && /^[79]\d{8}$/.test(cleaned.slice(4))) return `+251${cleaned.slice(4)}`;
  if (cleaned.startsWith('251') && /^[79]\d{8}$/.test(cleaned.slice(3))) return `+251${cleaned.slice(3)}`;
  if (cleaned.startsWith('0') && /^[79]\d{8}$/.test(cleaned.slice(1))) return `+251${cleaned.slice(1)}`;
  if (/^[79]\d{8}$/.test(cleaned)) return `+251${cleaned}`;
  return '';
}

function mapUrgency(priority: string): 'Low' | 'Medium' | 'High' {
  const p = priority.trim().toLowerCase();
  if (p === 'high' || p === 'urgent' || p === 'emergency' || p === 'time-sensitive' || p === 'time sensitive') return 'High';
  if (p === 'low' || p === 'flexible') return 'Low';
  return 'Medium';
}

function mapSubCity(neighborhood: string): string {
  const clean = neighborhood.trim();
  return NEIGHBORHOOD_TO_SUB_CITY.get(clean.toLowerCase()) || clean || 'Bole';
}

function mapPreferredDate(raw: string): string {
  const clean = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    const parsed = new Date(`${clean}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === clean) return clean;
  }
  const addisNow = new Date(Date.now() + 3 * 60 * 60 * 1000);
  return addisNow.toISOString().slice(0, 10);
}

function mapPreferredTime(raw: string): string {
  const clean = raw.trim();
  if (!clean) return '10:00 AM - 12:00 PM';
  return TIME_WINDOW_MAP.get(clean) || clean.slice(0, 80);
}

function jsonResponse(body: unknown, status: number, corsHeaders: Record<string, string>, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
      ...extraHeaders,
    },
  });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405, corsHeaders);
  }

  const clientIp =
    (req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for') || 'unknown')
      .split(',')[0]
      .trim() || 'unknown';
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonResponse(
      { error: 'Too many booking requests from this connection. Please wait a few minutes or reach us on WhatsApp or by phone.' },
      429,
      corsHeaders,
      { 'Retry-After': String(rate.retryAfterSeconds) },
    );
  }

  const supabaseUrl = (Deno.env.get('SUPABASE_URL') || '').trim().replace(/\/+$/, '');
  const serviceRoleKey = (Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '').trim();
  const notificationRole = (Deno.env.get('SUPABASE_NOTIFICATION_ROLE') || 'supervisor').trim() || 'supervisor';
  const sourceLabel = (Deno.env.get('SUPABASE_WORK_REQUEST_SOURCE') || 'Website Booking').trim() || 'Website Booking';

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: 'Booking service is not configured yet.' }, 503, corsHeaders);
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 5 * 1024 * 1024) {
      return jsonResponse({ error: 'Request payload is too large.' }, 413, corsHeaders);
    }
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400, corsHeaders);
  }

  // Hidden honeypot trap for automated spam bots
  if (typeof body['website'] === 'string' && body['website'].trim().length > 0) {
    return jsonResponse({ error: 'Submission could not be accepted.' }, 400, corsHeaders);
  }

  const customerName = String(body['customerName'] || '').trim();
  const normalizedPhone = normalizeEthiopianPhone(String(body['phone'] || ''));
  const email = String(body['email'] || '').trim();
  const city = String(body['city'] || 'Addis Ababa').trim();
  const neighborhood = String(body['neighborhood'] || '').trim();
  const propertyType = String(body['propertyType'] || '').trim();
  const propertySize = String(body['propertySize'] || '').trim();
  const addressInstructions = String(body['addressInstructions'] || '').trim();
  const serviceType = String(body['serviceType'] || 'individual').trim();
  const description = String(body['description'] || '').trim();
  const priority = String(body['priority'] || 'Standard').trim();
  const preferredDate = String(body['preferredDate'] || '').trim();
  const preferredTime = String(body['preferredTime'] || '').trim();
  const notes = String(body['notes'] || '').trim();
  const selectedServices = Array.isArray(body['selectedServices'])
    ? body['selectedServices'].map((s) => {
        const rec = (s && typeof s === 'object' ? s : {}) as Record<string, unknown>;
        return {
          categorySlug: String(rec['categorySlug'] || '').trim(),
          categoryTitle: String(rec['categoryTitle'] || '').trim(),
          problem: String(rec['problem'] || '').trim(),
        };
      }).filter((s) => s.categoryTitle.length > 0)
    : [];
  const photos = Array.isArray(body['photos']) ? body['photos'].filter((p) => typeof p === 'string').slice(0, 4) : [];

  const fields: Record<string, string> = {};
  if (customerName.length < 2) fields['customerName'] = 'Please enter your full name.';
  if (!/^\+251[79]\d{8}$/.test(normalizedPhone)) {
    fields['phone'] = 'Enter a valid Ethiopian mobile number (e.g. +251 91 123 4567 or 0911234567).';
  }
  if (!neighborhood) fields['neighborhood'] = 'Please select or enter your neighborhood.';
  if (!propertyType) fields['propertyType'] = 'Please select your property type.';
  if (selectedServices.length === 0) fields['selectedServices'] = 'Please select at least one service category.';
  if (description.length < 10) fields['description'] = 'Please describe what needs attention (at least 10 characters).';

  if (Object.keys(fields).length > 0) {
    return jsonResponse({ error: 'Please correct the highlighted fields.', fields }, 400, corsHeaders);
  }

  const dbHeaders = (extra?: Record<string, string>) => ({
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
    'Accept-Profile': 'public',
    'Content-Profile': 'public',
    ...extra,
  });

  try {
    // 1. Lookup existing customer by normalized Ethiopian phone
    const lookupUrl = new URL('/rest/v1/customers', supabaseUrl);
    lookupUrl.searchParams.set('select', 'id,customer_code');
    lookupUrl.searchParams.set('phone', `eq.${normalizedPhone}`);
    lookupUrl.searchParams.set('limit', '1');

    const lookupRes = await fetch(lookupUrl.toString(), {
      method: 'GET',
      headers: dbHeaders(),
      signal: AbortSignal.timeout(10000),
    });
    if (!lookupRes.ok) {
      const errText = await lookupRes.text();
      throw new Error(`Customer lookup failed (${lookupRes.status}) on ${supabaseUrl}: ${errText.slice(0, 300)}`);
    }
    const existingRows = (await lookupRes.json()) as Array<{ id?: string }>;
    let customerId = existingRows?.[0]?.id ? String(existingRows[0].id) : '';

    // 2. Create customer if not found
    const subCity = mapSubCity(neighborhood).slice(0, 80);
    if (!customerId) {
      const propertyMeta = [propertyType, propertySize].filter(Boolean).join(', ');
      const createCustRes = await fetch(`${supabaseUrl}/rest/v1/customers`, {
        method: 'POST',
        headers: dbHeaders({ Prefer: 'return=representation' }),
        body: JSON.stringify({
          full_name: customerName.slice(0, 160),
          phone: normalizedPhone,
          whatsapp_phone: normalizedPhone,
          email: email ? email.slice(0, 160) : null,
          address: (addressInstructions || `${neighborhood}, ${city}`).slice(0, 400),
          sub_city: subCity,
          notes: propertyMeta ? `Property: ${propertyMeta} (via website)` : 'Created via website booking form',
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!createCustRes.ok) {
        const errText = await createCustRes.text();
        throw new Error(`Customer insert failed (${createCustRes.status}): ${errText.slice(0, 300)}`);
      }
      const insertedCust = (await createCustRes.json()) as Array<{ id?: string }>;
      customerId = insertedCust?.[0]?.id ? String(insertedCust[0].id) : '';
      if (!customerId) throw new Error('Customer insert did not return an ID');
    }

    // 3. Insert work_requests row
    const descLines: string[] = [];
    if (serviceType && serviceType !== 'individual') descLines.push(`Request Type: ${serviceType}`);
    descLines.push(
      `Selected Services: ${selectedServices.map((s) => (s.problem ? `${s.categoryTitle} — ${s.problem}` : s.categoryTitle)).join('; ')}`,
    );
    descLines.push(`Details: ${description}`);
    const propParts = [propertyType, propertySize].filter(Boolean);
    if (propParts.length > 0) descLines.push(`Property: ${propParts.join(', ')}`);
    if (addressInstructions) descLines.push(`Address / Landmark: ${addressInstructions}`);
    else descLines.push(`Area: ${neighborhood}, ${city}`);
    if (email) descLines.push(`Email: ${email}`);
    if (notes) descLines.push(`Notes: ${notes}`);
    if (photos.length > 0) descLines.push(`Photos submitted on website: ${photos.length}`);

    const primaryCategory = selectedServices[0].categoryTitle.slice(0, 120);
    const urgency = mapUrgency(priority);
    const mappedDate = mapPreferredDate(preferredDate);
    const mappedTime = mapPreferredTime(preferredTime);

    const createReqRes = await fetch(`${supabaseUrl}/rest/v1/work_requests`, {
      method: 'POST',
      headers: dbHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify({
        customer_id: customerId,
        service_category: primaryCategory,
        description: descLines.join('\n').slice(0, 4000),
        urgency,
        preferred_date: mappedDate,
        preferred_time: mappedTime,
        source: sourceLabel.slice(0, 60),
        status: 'Call Registered',
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!createReqRes.ok) {
      const errText = await createReqRes.text();
      throw new Error(`Work request insert failed (${createReqRes.status}): ${errText.slice(0, 300)}`);
    }
    const insertedReq = (await createReqRes.json()) as Array<{ id?: string; request_code?: string }>;
    const workRequestId = insertedReq?.[0]?.id ? String(insertedReq[0].id) : '';
    const requestCode = insertedReq?.[0]?.request_code ? String(insertedReq[0].request_code) : workRequestId;
    if (!workRequestId) throw new Error('Work request insert did not return an ID');

    // 4. Best-effort supervisor notification inside the operations app
    try {
      await fetch(`${supabaseUrl}/rest/v1/notifications`, {
        method: 'POST',
        headers: dbHeaders({ Prefer: 'return=minimal' }),
        body: JSON.stringify({
          target_role: notificationRole,
          type: 'NEW_WORK_REQUEST',
          title: `New Website Booking: ${requestCode}`,
          message: `${customerName} (${subCity}) requested ${primaryCategory} [${urgency}] for ${mappedDate}.`,
          related_id: workRequestId,
          read: false,
        }),
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      // Do not fail a saved booking if notification creation fails
    }

    return jsonResponse(
      {
        enquiry: {
          referenceCode: requestCode,
          customerName,
          phone: normalizedPhone,
          city,
          neighborhood,
          priority,
          preferredDate: mappedDate,
          preferredTime: mappedTime,
          status: 'Call Registered',
        },
        supabaseSynced: true,
      },
      201,
      corsHeaders,
    );
  } catch (err) {
    console.error('boldfix-booking error:', err instanceof Error ? err.message : 'unknown');
    return jsonResponse(
      {
        error: 'We could not register your booking right now. Please try again or reach us directly on WhatsApp or by phone.',
      },
      502,
      corsHeaders,
    );
  }
});
