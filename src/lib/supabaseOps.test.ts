import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildCustomerPayload,
  buildWorkRequestPayload,
  mapPreferredDateToIso,
  mapPreferredTimeToOps,
  mapSubCityToAddis,
  mapUrgencyToSupabase,
  syncBookingToSupabase,
  validateSupabaseBaseUrl,
  type WebsiteBookingInput,
} from './supabaseOps.ts';

const sampleBooking: WebsiteBookingInput = {
  referenceCode: 'BF-TEST-1234',
  customerName: 'Almaz Bekele',
  phone: '0911234567',
  email: 'almaz@example.com',
  city: 'Addis Ababa',
  neighborhood: 'Gerji',
  propertyType: 'Apartment',
  propertySize: '2-3 Bedrooms',
  addressInstructions: 'Cameroon St, Near Edna Mall, House #402',
  serviceType: 'individual',
  selectedServices: [
    {
      categorySlug: 'plumbing',
      categoryTitle: 'Plumbing',
      problem: 'Kitchen sink leak',
    },
  ],
  description: 'Water dripping under kitchen sink since morning.',
  priority: 'Time-Sensitive',
  preferredDate: '2026-12-26',
  preferredTime: 'Morning (8:30 AM – 12:00 PM)',
  notes: 'Call guard at gate.',
  photoCount: 2,
};

test('maps website priority, sub-city, date, and time to Supabase operations constraints', () => {
  assert.equal(mapUrgencyToSupabase('Time-Sensitive'), 'High');
  assert.equal(mapUrgencyToSupabase('Flexible'), 'Low');
  assert.equal(mapUrgencyToSupabase('Standard'), 'Medium');
  assert.equal(mapUrgencyToSupabase(''), 'Medium');

  assert.equal(mapSubCityToAddis('Gerji'), 'Bole');
  assert.equal(mapSubCityToAddis('Sarbet'), 'Nifas Silk-Lafto');
  assert.equal(mapSubCityToAddis('Lamberet'), 'Yeka');
  assert.equal(mapSubCityToAddis('Bole'), 'Bole');
  assert.equal(mapSubCityToAddis('Kazanchis'), 'Kirkos');

  assert.equal(mapPreferredDateToIso('2026-12-26'), '2026-12-26');
  assert.equal(
    mapPreferredDateToIso('not-a-date', new Date('2026-12-25T22:00:00Z')),
    '2026-12-26',
  );
  assert.equal(mapPreferredTimeToOps('Morning (8:30 AM – 12:00 PM)'), '08:30 AM - 12:00 PM');
  assert.equal(mapPreferredTimeToOps('Afternoon (12:30 PM – 4:30 PM)'), '12:30 PM - 04:30 PM');
  assert.equal(mapPreferredTimeToOps(''), '10:00 AM - 12:00 PM');
});

test('rejects insecure or malformed Supabase URLs', () => {
  assert.equal(validateSupabaseBaseUrl('https://abcxyz.supabase.co/'), 'https://abcxyz.supabase.co');
  assert.throws(() => validateSupabaseBaseUrl('http://abcxyz.supabase.co'));
  assert.throws(() => validateSupabaseBaseUrl('https://user:pass@abcxyz.supabase.co'));
  assert.throws(() => validateSupabaseBaseUrl('not-a-url'));
});

test('builds exact customer and work_requests payloads matching schema', () => {
  const customer = buildCustomerPayload(sampleBooking);
  assert.equal(customer.phone, '+251911234567');
  assert.equal(customer.whatsapp_phone, '+251911234567');
  assert.equal(customer.sub_city, 'Bole');
  assert.equal(customer.address, 'Cameroon St, Near Edna Mall, House #402');

  const workReq = buildWorkRequestPayload(sampleBooking, 'cust-uuid-1');
  assert.equal(workReq.customer_id, 'cust-uuid-1');
  assert.equal(workReq.service_category, 'Plumbing');
  assert.equal(workReq.urgency, 'High');
  assert.equal(workReq.preferred_date, '2026-12-26');
  assert.equal(workReq.preferred_time, '08:30 AM - 12:00 PM');
  assert.equal(workReq.source, 'Website Booking');
  assert.equal(workReq.status, 'Call Registered');
  assert.match(workReq.description, /Kitchen sink leak/);
  assert.match(workReq.description, /Photos submitted on website: 2/);
  assert.match(workReq.description, /BF-TEST-1234/);
});

test('creates customer, work request, and supervisor notification when phone is new', async () => {
  const calls: Array<{ url: string; method: string; body?: Record<string, unknown> }> = [];
  const mockFetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method || 'GET';
    const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : undefined;
    calls.push({ url, method, body });

    if (url.includes('/rest/v1/customers') && method === 'GET') {
      return new Response('[]', { status: 200 });
    }
    if (url.includes('/rest/v1/customers') && method === 'POST') {
      return new Response(JSON.stringify([{ id: 'cust-1', customer_code: 'CUS-001' }]), {
        status: 201,
      });
    }
    if (url.includes('/rest/v1/work_requests') && method === 'POST') {
      return new Response(JSON.stringify([{ id: 'wr-1', request_code: 'REQ-1001' }]), {
        status: 201,
      });
    }
    if (url.includes('/rest/v1/notifications') && method === 'POST') {
      return new Response('', { status: 201 });
    }
    return new Response('unexpected', { status: 500 });
  }) as typeof fetch;

  const result = await syncBookingToSupabase(sampleBooking, {
    url: 'https://demo.supabase.co',
    serviceRoleKey: 'test-key-placeholder',
  }, mockFetch);

  assert.equal(result.customerId, 'cust-1');
  assert.equal(result.customerCreated, true);
  assert.equal(result.workRequestId, 'wr-1');
  assert.equal(result.requestCode, 'REQ-1001');
  assert.equal(result.notificationCreated, true);
  assert.equal(calls.length, 4);
  assert.equal(calls[2]?.body?.['status'], 'Call Registered');
  assert.equal(calls[3]?.body?.['target_role'], 'supervisor');
  assert.equal(calls[3]?.body?.['related_id'], 'wr-1');
});

test('reuses existing customer when normalized phone matches and succeeds even if notification fails', async () => {
  const calls: Array<{ url: string; method: string }> = [];
  const mockFetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method || 'GET';
    calls.push({ url, method });

    if (url.includes('/rest/v1/customers') && method === 'GET') {
      return new Response(JSON.stringify([{ id: 'cust-existing', customer_code: 'CUS-009' }]), {
        status: 200,
      });
    }
    if (url.includes('/rest/v1/work_requests') && method === 'POST') {
      return new Response(JSON.stringify([{ id: 'wr-2', request_code: 'REQ-1002' }]), {
        status: 201,
      });
    }
    if (url.includes('/rest/v1/notifications') && method === 'POST') {
      return new Response('role mismatch', { status: 400 });
    }
    return new Response('unexpected', { status: 500 });
  }) as typeof fetch;

  const result = await syncBookingToSupabase(sampleBooking, {
    url: 'https://demo.supabase.co',
    serviceRoleKey: 'test-key-placeholder',
  }, mockFetch);

  assert.equal(result.customerId, 'cust-existing');
  assert.equal(result.customerCreated, false);
  assert.equal(result.requestCode, 'REQ-1002');
  assert.equal(result.notificationCreated, false);
  assert.equal(calls.length, 3);
});
