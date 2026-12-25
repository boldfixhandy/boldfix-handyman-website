import { normalizeEthiopianPhone } from '../utils/boldfixLogic.ts';

export type SupabaseUrgency = 'Low' | 'Medium' | 'High';

export interface WebsiteBookingInput {
  referenceCode?: string;
  customerName: string;
  phone: string;
  email?: string;
  city?: string;
  neighborhood: string;
  propertyType?: string;
  propertySize?: string;
  addressInstructions?: string;
  serviceType?: string;
  selectedServices: Array<{
    categorySlug: string;
    categoryTitle: string;
    problem: string;
  }>;
  description: string;
  priority?: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
  photoCount?: number;
}

export interface SupabaseOpsConfig {
  url: string;
  serviceRoleKey: string;
  notificationRole?: string;
  sourceLabel?: string;
}

export interface SupabaseSyncResult {
  customerId: string;
  customerCode: string;
  workRequestId: string;
  requestCode: string;
  customerCreated: boolean;
  notificationCreated: boolean;
}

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

export function readSupabaseOpsConfig(env: NodeJS.ProcessEnv = process.env): SupabaseOpsConfig | null {
  const url = (env['SUPABASE_URL'] || '').trim().replace(/\/+$/, '');
  const serviceRoleKey = (env['SUPABASE_SERVICE_ROLE_KEY'] || '').trim();
  if (!url || !serviceRoleKey) return null;

  return {
    url,
    serviceRoleKey,
    notificationRole: (env['SUPABASE_NOTIFICATION_ROLE'] || 'supervisor').trim() || 'supervisor',
    sourceLabel: (env['SUPABASE_WORK_REQUEST_SOURCE'] || 'Website Booking').trim() || 'Website Booking',
  };
}

export function validateSupabaseBaseUrl(rawUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('SUPABASE_URL is not a valid URL.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('SUPABASE_URL must use https://.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('SUPABASE_URL must not contain embedded credentials.');
  }
  return parsed.origin;
}

export function mapUrgencyToSupabase(priority?: string): SupabaseUrgency {
  const normalized = (priority || '').trim().toLowerCase();
  if (
    normalized === 'high' ||
    normalized === 'urgent' ||
    normalized === 'emergency' ||
    normalized === 'time-sensitive' ||
    normalized === 'time sensitive'
  ) {
    return 'High';
  }
  if (normalized === 'low' || normalized === 'flexible') {
    return 'Low';
  }
  return 'Medium';
}

export function mapSubCityToAddis(neighborhood?: string): string {
  const clean = (neighborhood || '').trim();
  if (!clean) return 'Bole';
  const mapped = NEIGHBORHOOD_TO_SUB_CITY.get(clean.toLowerCase());
  return mapped || clean;
}

export function mapPreferredDateToIso(preferredDate?: string, now: Date = new Date()): string {
  const raw = (preferredDate || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const parsed = new Date(`${raw}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === raw) {
      return raw;
    }
  }
  // Default to today's date in Addis Ababa (UTC+3)
  const addisDate = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  return addisDate.toISOString().slice(0, 10);
}

export function mapPreferredTimeToOps(preferredTime?: string): string {
  const raw = (preferredTime || '').trim();
  if (!raw) return '10:00 AM - 12:00 PM';
  const mapped = TIME_WINDOW_MAP.get(raw);
  if (mapped) return mapped;
  return raw.slice(0, 80);
}

export function buildWorkRequestDescription(input: WebsiteBookingInput): string {
  const lines: string[] = [];

  if (input.referenceCode) {
    lines.push(`Website Ref: ${input.referenceCode}`);
  }
  if (input.serviceType && input.serviceType !== 'individual') {
    lines.push(`Request Type: ${input.serviceType}`);
  }
  if (input.selectedServices.length > 0) {
    const serviceList = input.selectedServices
      .map((s) => (s.problem ? `${s.categoryTitle} — ${s.problem}` : s.categoryTitle))
      .join('; ');
    lines.push(`Selected Services: ${serviceList}`);
  }
  if (input.description.trim()) {
    lines.push(`Details: ${input.description.trim()}`);
  }
  const locationParts = [input.neighborhood, input.city].map((p) => (p || '').trim()).filter(Boolean);
  const propertyParts = [input.propertyType, input.propertySize].map((p) => (p || '').trim()).filter(Boolean);
  if (propertyParts.length > 0) {
    lines.push(`Property: ${propertyParts.join(', ')}`);
  }
  if (input.addressInstructions?.trim()) {
    lines.push(`Address / Landmark: ${input.addressInstructions.trim()}`);
  } else if (locationParts.length > 0) {
    lines.push(`Area: ${locationParts.join(', ')}`);
  }
  if (input.email?.trim()) {
    lines.push(`Email: ${input.email.trim()}`);
  }
  if (input.notes?.trim()) {
    lines.push(`Notes: ${input.notes.trim()}`);
  }
  if (input.photoCount && input.photoCount > 0) {
    lines.push(`Photos submitted on website: ${input.photoCount}`);
  }

  return lines.join('\n').trim() || 'Website booking request submitted.';
}

export function buildCustomerPayload(input: WebsiteBookingInput) {
  const normalizedPhone = normalizeEthiopianPhone(input.phone) || input.phone.trim();
  const city = (input.city || 'Addis Ababa').trim();
  const neighborhood = (input.neighborhood || 'Bole').trim();
  const address = (input.addressInstructions || '').trim() || `${neighborhood}, ${city}`;
  const noteParts = [input.propertyType, input.propertySize]
    .map((v) => (v || '').trim())
    .filter(Boolean);

  return {
    full_name: input.customerName.trim().slice(0, 160),
    phone: normalizedPhone.slice(0, 32),
    whatsapp_phone: normalizedPhone.slice(0, 32),
    email: input.email?.trim() ? input.email.trim().slice(0, 160) : null,
    address: address.slice(0, 400),
    sub_city: mapSubCityToAddis(neighborhood).slice(0, 80),
    notes: noteParts.length > 0 ? `Property: ${noteParts.join(', ')} (via website)` : 'Created via website booking form',
  };
}

export function buildWorkRequestPayload(
  input: WebsiteBookingInput,
  customerId: string,
  sourceLabel = 'Website Booking',
  now: Date = new Date(),
) {
  const primaryCategory =
    input.selectedServices.map((s) => s.categoryTitle.trim()).filter(Boolean)[0] ||
    'General Home Maintenance';

  return {
    customer_id: customerId,
    service_category: primaryCategory.slice(0, 120),
    description: buildWorkRequestDescription(input).slice(0, 4000),
    urgency: mapUrgencyToSupabase(input.priority),
    preferred_date: mapPreferredDateToIso(input.preferredDate, now),
    preferred_time: mapPreferredTimeToOps(input.preferredTime),
    source: sourceLabel.slice(0, 60),
    status: 'Call Registered',
  };
}

function buildHeaders(serviceRoleKey: string, extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
    'Accept-Profile': 'public',
    'Content-Profile': 'public',
    ...extra,
  };
}

async function parseJsonOrThrow(res: Response, actionLabel: string): Promise<unknown> {
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Supabase ${actionLabel} failed with HTTP ${res.status}.`);
  }
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Supabase ${actionLabel} returned invalid JSON.`);
  }
}

export async function syncBookingToSupabase(
  input: WebsiteBookingInput,
  config: SupabaseOpsConfig,
  fetchImpl: typeof fetch = fetch,
  now: Date = new Date(),
): Promise<SupabaseSyncResult> {
  const origin = validateSupabaseBaseUrl(config.url);
  const customerData = buildCustomerPayload(input);

  // 1. Reuse existing customer by normalized Ethiopian phone if present
  const strictNormalizedPhone = normalizeEthiopianPhone(input.phone);
  let customerId = '';
  let customerCode = '';
  let customerCreated = false;

  if (/^\+251[79]\d{8}$/.test(strictNormalizedPhone)) {
    const lookupUrl = new URL('/rest/v1/customers', origin);
    lookupUrl.searchParams.set('select', 'id,customer_code');
    lookupUrl.searchParams.set('phone', `eq.${strictNormalizedPhone}`);
    lookupUrl.searchParams.set('limit', '1');

    const lookupRes = await fetchImpl(lookupUrl.toString(), {
      method: 'GET',
      headers: buildHeaders(config.serviceRoleKey),
      signal: AbortSignal.timeout(10000),
    });
    const existingRows = (await parseJsonOrThrow(lookupRes, 'customer lookup')) as Array<{
      id?: string;
      customer_code?: string;
    }> | null;

    if (Array.isArray(existingRows) && existingRows[0]?.id) {
      customerId = String(existingRows[0].id);
      customerCode = String(existingRows[0].customer_code || '');
    }
  }

  if (!customerId) {
    // 2. Create a new customer profile
    const createCustomerUrl = new URL('/rest/v1/customers', origin);
    const createCustomerRes = await fetchImpl(createCustomerUrl.toString(), {
      method: 'POST',
      headers: buildHeaders(config.serviceRoleKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(customerData),
      signal: AbortSignal.timeout(10000),
    });
    const insertedCustomers = (await parseJsonOrThrow(
      createCustomerRes,
      'customer insert',
    )) as Array<{ id?: string; customer_code?: string }> | null;
    if (!Array.isArray(insertedCustomers) || !insertedCustomers[0]?.id) {
      throw new Error('Supabase customer insert did not return a customer ID.');
    }
    customerId = String(insertedCustomers[0].id);
    customerCode = String(insertedCustomers[0].customer_code || '');
    customerCreated = true;
  }

  // 3. Insert the work request
  const workRequestPayload = buildWorkRequestPayload(
    input,
    customerId,
    config.sourceLabel || 'Website Booking',
    now,
  );
  const createRequestUrl = new URL('/rest/v1/work_requests', origin);
  const createRequestRes = await fetchImpl(createRequestUrl.toString(), {
    method: 'POST',
    headers: buildHeaders(config.serviceRoleKey, { Prefer: 'return=representation' }),
    body: JSON.stringify(workRequestPayload),
    signal: AbortSignal.timeout(10000),
  });
  const insertedRequests = (await parseJsonOrThrow(
    createRequestRes,
    'work request insert',
  )) as Array<{ id?: string; request_code?: string }> | null;
  if (!Array.isArray(insertedRequests) || !insertedRequests[0]?.id) {
    throw new Error('Supabase work request insert did not return a request ID.');
  }

  const workRequestId = String(insertedRequests[0].id);
  const requestCode = String(insertedRequests[0].request_code || input.referenceCode || workRequestId);

  // 4. Best-effort supervisor notification inside the operations dashboard
  let notificationCreated = false;
  try {
    const notifyUrl = new URL('/rest/v1/notifications', origin);
    const notifyRes = await fetchImpl(notifyUrl.toString(), {
      method: 'POST',
      headers: buildHeaders(config.serviceRoleKey, { Prefer: 'return=minimal' }),
      body: JSON.stringify({
        target_role: config.notificationRole || 'supervisor',
        type: 'NEW_WORK_REQUEST',
        title: `New Website Booking: ${requestCode}`,
        message: `${customerData.full_name} (${customerData.sub_city}) requested ${workRequestPayload.service_category} [${workRequestPayload.urgency}] for ${workRequestPayload.preferred_date}.`,
        related_id: workRequestId,
        read: false,
      }),
      signal: AbortSignal.timeout(10000),
    });
    notificationCreated = notifyRes.ok;
  } catch (err) {
    console.error('Supabase supervisor notification failed:', err instanceof Error ? err.message : err);
  }

  return {
    customerId,
    customerCode,
    workRequestId,
    requestCode,
    customerCreated,
    notificationCreated,
  };
}
