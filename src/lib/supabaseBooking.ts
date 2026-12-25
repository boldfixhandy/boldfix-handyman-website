export interface BookingSyncInput {
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  neighborhood: string;
  propertyType: string;
  propertySize?: string;
  addressInstructions?: string;
  serviceType: string;
  selectedServices: Array<{ categorySlug: string; categoryTitle: string; problem: string }>;
  description: string;
  priority: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
  photoCount?: number;
}

export interface SupabaseSyncConfig {
  url: string;
  serviceRoleKey: string;
  notifyRole?: string;
}

export interface SupabaseBookingResult {
  customerId: string;
  customerCode: string | null;
  workRequestId: string;
  requestCode: string;
  supervisorNotified: boolean;
}

const VALID_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Validates and reads Supabase server-side configuration from environment variables.
 * Enforces HTTPS (except localhost for local testing) and never exposes keys to client code.
 */
export function getSupabaseBookingConfig(
  env: Record<string, string | undefined> = process.env,
): SupabaseSyncConfig | null {
  const rawUrl = (env['SUPABASE_URL'] || '').trim().replace(/\/+$/, '');
  const serviceRoleKey = (env['SUPABASE_SERVICE_ROLE_KEY'] || '').trim();
  if (!rawUrl || !serviceRoleKey) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('SUPABASE_URL is not a valid URL.');
  }

  const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  if (parsed.protocol !== 'https:' && !isLocal) {
    throw new Error('SUPABASE_URL must use https://.');
  }

  const notifyRole = (env['SUPABASE_NOTIFY_ROLE'] || 'supervisor').trim() || 'supervisor';
  return {
    url: `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, ''),
    serviceRoleKey,
    notifyRole,
  };
}

/** Maps Boldfix booking priorities to Supabase work_requests_urgency_check values. */
export function mapPriorityToUrgency(priority: string): 'Low' | 'Medium' | 'High' {
  const normalized = (priority || '').trim().toLowerCase();
  if (
    normalized === 'high' ||
    normalized === 'time-sensitive' ||
    normalized === 'urgent' ||
    normalized === 'emergency'
  ) {
    return 'High';
  }
  if (normalized === 'low' || normalized === 'flexible') {
    return 'Low';
  }
  return 'Medium';
}

/** Returns a valid YYYY-MM-DD date string, defaulting to today in Addis Ababa (UTC+3). */
export function normalizePreferredDate(preferredDate?: string, now: Date = new Date()): string {
  const trimmed = (preferredDate || '').trim();
  if (VALID_DATE_REGEX.test(trimmed)) {
    const parsed = new Date(`${trimmed}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === trimmed) {
      return trimmed;
    }
  }

  const addisMs = now.getTime() + 3 * 60 * 60 * 1000;
  return new Date(addisMs).toISOString().slice(0, 10);
}

/** Builds clean customer and work_requests payloads matching the operations Supabase schema. */
export function buildSupabaseBookingPayloads(input: BookingSyncInput, now: Date = new Date()) {
  const fullName = input.customerName.trim().slice(0, 160);
  const phone = input.phone.trim().slice(0, 40);
  const email = (input.email || '').trim().slice(0, 160);
  const city = (input.city || 'Addis Ababa').trim().slice(0, 80);
  const subCity = (input.neighborhood || 'Bole').trim().slice(0, 80) || 'Bole';
  const addressInstructions = (input.addressInstructions || '').trim().slice(0, 300);

  const addressParts = [addressInstructions, `${subCity}, ${city}`].filter(Boolean);
  const address = addressParts.join(' — ');

  const primaryCategory =
    input.selectedServices[0]?.categoryTitle?.trim() || 'General Home Maintenance';

  const serviceLines = input.selectedServices.map((s) => {
    const problem = s.problem?.trim();
    return problem ? `- ${s.categoryTitle}: ${problem}` : `- ${s.categoryTitle}`;
  });

  const detailSections: string[] = [
    input.description.trim(),
    serviceLines.length > 0 ? `Selected Services:\n${serviceLines.join('\n')}` : '',
    input.propertyType
      ? `Property: ${input.propertyType}${input.propertySize ? ` (${input.propertySize})` : ''}`
      : '',
    input.serviceType ? `Request Type: ${input.serviceType}` : '',
    addressInstructions ? `Address / Landmark: ${addressInstructions}` : '',
    email ? `Email: ${email}` : '',
    input.notes?.trim() ? `Customer Notes: ${input.notes.trim()}` : '',
    input.photoCount && input.photoCount > 0
      ? `Photos attached on website booking: ${input.photoCount} (also check website alert/admin if configured)`
      : '',
  ].filter(Boolean);

  const preferredTime =
    (input.preferredTime || '').trim().slice(0, 100) || '10:00 AM - 12:00 PM';

  return {
    customer: {
      full_name: fullName,
      phone,
      whatsapp_phone: phone,
      email: email || null,
      address,
      sub_city: subCity,
      notes: 'Created from boldfix.et website booking form',
    },
    workRequest: {
      service_category: primaryCategory.slice(0, 160),
      description: detailSections.join('\n\n').slice(0, 4000),
      urgency: mapPriorityToUrgency(input.priority),
      preferred_date: normalizePreferredDate(input.preferredDate, now),
      preferred_time: preferredTime,
      source: 'Website Booking',
      status: 'Call Registered',
    },
  };
}

function buildRestHeaders(serviceRoleKey: string, extra?: Record<string, string>) {
  return {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

/**
 * Registers a website booking inside the operations Supabase database:
 * 1) Reuses an existing customer matching the normalized phone, or inserts a new customer.
 * 2) Inserts a new work_requests row with status "Call Registered" and source "Website Booking".
 * 3) Best-effort inserts a supervisor notification row (non-fatal if schema rules reject it).
 */
export async function syncBookingToSupabase(
  config: SupabaseSyncConfig,
  input: BookingSyncInput,
  fetchImpl: typeof fetch = fetch,
): Promise<SupabaseBookingResult> {
  const payloads = buildSupabaseBookingPayloads(input);
  const restBase = `${config.url}/rest/v1`;

  // 1. Lookup existing customer by exact normalized phone (safely URL-encoded)
  const lookupUrl = `${restBase}/customers?select=id,customer_code&phone=eq.${encodeURIComponent(
    payloads.customer.phone,
  )}&limit=1`;
  const lookupRes = await fetchImpl(lookupUrl, {
    method: 'GET',
    headers: buildRestHeaders(config.serviceRoleKey),
  });

  if (!lookupRes.ok) {
    const errText = await lookupRes.text().catch(() => '');
    throw new Error(`Supabase customer lookup failed (${lookupRes.status}): ${errText.slice(0, 200)}`);
  }

  const existingRows = (await lookupRes.json()) as Array<{
    id?: string;
    customer_code?: string | null;
  }>;

  let customerId = existingRows[0]?.id || '';
  let customerCode = existingRows[0]?.customer_code ?? null;

  if (!customerId) {
    const createCustRes = await fetchImpl(`${restBase}/customers?select=id,customer_code`, {
      method: 'POST',
      headers: buildRestHeaders(config.serviceRoleKey, {
        Prefer: 'return=representation',
      }),
      body: JSON.stringify(payloads.customer),
    });

    if (!createCustRes.ok) {
      const errText = await createCustRes.text().catch(() => '');
      throw new Error(
        `Supabase customer creation failed (${createCustRes.status}): ${errText.slice(0, 200)}`,
      );
    }

    const createdCustomers = (await createCustRes.json()) as Array<{
      id?: string;
      customer_code?: string | null;
    }>;
    customerId = createdCustomers[0]?.id || '';
    customerCode = createdCustomers[0]?.customer_code ?? null;
  }

  if (!customerId) {
    throw new Error('Supabase did not return a customer ID.');
  }

  // 2. Insert work_requests row
  const createReqRes = await fetchImpl(`${restBase}/work_requests?select=id,request_code`, {
    method: 'POST',
    headers: buildRestHeaders(config.serviceRoleKey, {
      Prefer: 'return=representation',
    }),
    body: JSON.stringify({
      ...payloads.workRequest,
      customer_id: customerId,
    }),
  });

  if (!createReqRes.ok) {
    const errText = await createReqRes.text().catch(() => '');
    throw new Error(
      `Supabase work request creation failed (${createReqRes.status}): ${errText.slice(0, 200)}`,
    );
  }

  const createdRequests = (await createReqRes.json()) as Array<{
    id?: string;
    request_code?: string;
  }>;
  const workRequestId = createdRequests[0]?.id || '';
  const requestCode = createdRequests[0]?.request_code || '';

  if (!workRequestId || !requestCode) {
    throw new Error('Supabase did not return a work request ID/code.');
  }

  // 3. Best-effort supervisor notification row (never fails the booking if schema rejects it)
  let supervisorNotified = false;
  try {
    const notifyRes = await fetchImpl(`${restBase}/notifications`, {
      method: 'POST',
      headers: buildRestHeaders(config.serviceRoleKey, {
        Prefer: 'return=minimal',
      }),
      body: JSON.stringify({
        target_role: config.notifyRole || 'supervisor',
        type: 'NEW_WORK_REQUEST',
        title: `New Website Booking: ${requestCode}`,
        message: `${payloads.customer.full_name} (${payloads.customer.sub_city}) — ${payloads.workRequest.service_category}`,
        related_id: workRequestId,
      }),
    });
    if (notifyRes.ok) {
      supervisorNotified = true;
      await fetchImpl(
        `${restBase}/work_requests?id=eq.${encodeURIComponent(workRequestId)}`,
        {
          method: 'PATCH',
          headers: buildRestHeaders(config.serviceRoleKey, {
            Prefer: 'return=minimal',
          }),
          body: JSON.stringify({
            supervisor_notified_at: new Date().toISOString(),
          }),
        },
      ).catch(() => {});
    }
  } catch {
    // Non-fatal: work request is already safely saved in Supabase.
  }

  return {
    customerId,
    customerCode,
    workRequestId,
    requestCode,
    supervisorNotified,
  };
}
