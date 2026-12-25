import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSupabaseBookingPayloads,
  getSupabaseBookingConfig,
  mapPriorityToUrgency,
  normalizePreferredDate,
  syncBookingToSupabase,
} from './supabaseBooking.ts';

test('getSupabaseBookingConfig returns null when env vars are missing and enforces HTTPS', () => {
  assert.equal(getSupabaseBookingConfig({}), null);
  assert.equal(getSupabaseBookingConfig({ SUPABASE_URL: 'https://abc.supabase.co' }), null);

  assert.throws(() =>
    getSupabaseBookingConfig({
      SUPABASE_URL: 'http://abc.supabase.co',
      SUPABASE_SERVICE_ROLE_KEY: 'test-key',
    }),
  );

  const cfg = getSupabaseBookingConfig({
    SUPABASE_URL: 'https://abc.supabase.co/',
    SUPABASE_SERVICE_ROLE_KEY: 'test-secret-placeholder',
  });
  assert.deepEqual(cfg, {
    url: 'https://abc.supabase.co',
    serviceRoleKey: 'test-secret-placeholder',
    notifyRole: 'supervisor',
  });
});

test('mapPriorityToUrgency maps all Boldfix priorities to valid Supabase CHECK values', () => {
  assert.equal(mapPriorityToUrgency('Time-Sensitive'), 'High');
  assert.equal(mapPriorityToUrgency('urgent'), 'High');
  assert.equal(mapPriorityToUrgency('Flexible'), 'Low');
  assert.equal(mapPriorityToUrgency('Standard'), 'Medium');
  assert.equal(mapPriorityToUrgency('anything-else'), 'Medium');
});

test('normalizePreferredDate preserves valid YYYY-MM-DD and defaults to Addis Ababa date', () => {
  const fixedNow = new Date('2026-12-25T22:30:00Z'); // 2026-12-26 01:30 EAT
  assert.equal(normalizePreferredDate('2026-12-30', fixedNow), '2026-12-30');
  assert.equal(normalizePreferredDate('2026-02-31', fixedNow), '2026-12-26');
  assert.equal(normalizePreferredDate('', fixedNow), '2026-12-26');
});

test('buildSupabaseBookingPayloads formats customers and work_requests cleanly', () => {
  const result = buildSupabaseBookingPayloads(
    {
      customerName: 'Almaz Bekele',
      phone: '+251911234567',
      email: 'almaz@example.com',
      city: 'Addis Ababa',
      neighborhood: 'Bole',
      propertyType: 'Apartment',
      propertySize: '3 Bedroom',
      addressInstructions: 'Cameroon St, Near Edna Mall',
      serviceType: 'individual',
      selectedServices: [
        {
          categorySlug: 'plumbing-sanitary',
          categoryTitle: 'Plumbing & Sanitary Systems',
          problem: 'Active leak under kitchen sink',
        },
      ],
      description: 'Water dripping under sink cabinet since morning.',
      priority: 'Time-Sensitive',
      preferredDate: '2026-12-27',
      preferredTime: 'Morning (8:30 AM – 12:00 PM)',
      notes: 'Call at gate',
      photoCount: 2,
    },
    new Date('2026-12-25T10:00:00Z'),
  );

  assert.equal(result.customer.sub_city, 'Bole');
  assert.equal(result.customer.whatsapp_phone, '+251911234567');
  assert.equal(result.customer.email, 'almaz@example.com');
  assert.equal(result.workRequest.urgency, 'High');
  assert.equal(result.workRequest.status, 'Call Registered');
  assert.equal(result.workRequest.source, 'Website Booking');
  assert.equal(result.workRequest.preferred_date, '2026-12-27');
  assert.match(result.workRequest.description, /Active leak under kitchen sink/);
  assert.match(result.workRequest.description, /Photos attached on website booking: 2/);
});

test('syncBookingToSupabase creates customer when missing, inserts work_request, and notifies supervisor', async () => {
  const calls: Array<{ url: string; method: string; body?: string }> = [];
  const fakeFetch: typeof fetch = async (input, init) => {
    const url = String(input);
    const method = init?.method || 'GET';
    calls.push({ url, method, body: typeof init?.body === 'string' ? init.body : undefined });

    if (method === 'GET' && url.includes('/customers?')) {
      return new Response(JSON.stringify([]), { status: 200 });
    }
    if (method === 'POST' && url.includes('/customers?')) {
      return new Response(
        JSON.stringify([{ id: 'cust-1', customer_code: 'CUS-001' }]),
        { status: 201 },
      );
    }
    if (method === 'POST' && url.includes('/work_requests?')) {
      return new Response(
        JSON.stringify([{ id: 'wr-1', request_code: 'REQ-1001' }]),
        { status: 201 },
      );
    }
    if (method === 'POST' && url.includes('/notifications')) {
      return new Response('', { status: 201 });
    }
    if (method === 'PATCH' && url.includes('/work_requests?')) {
      return new Response('', { status: 204 });
    }
    return new Response('Unexpected call', { status: 500 });
  };

  const res = await syncBookingToSupabase(
    {
      url: 'https://proj.supabase.co',
      serviceRoleKey: 'test-key',
      notifyRole: 'supervisor',
    },
    {
      customerName: 'Almaz Bekele',
      phone: '+251911234567',
      city: 'Addis Ababa',
      neighborhood: 'Bole',
      propertyType: 'House',
      serviceType: 'individual',
      selectedServices: [
        { categorySlug: 'electrical', categoryTitle: 'Electrical', problem: 'Tripping breaker' },
      ],
      description: 'Main breaker trips when water heater turns on.',
      priority: 'Standard',
    },
    fakeFetch,
  );

  assert.deepEqual(res, {
    customerId: 'cust-1',
    customerCode: 'CUS-001',
    workRequestId: 'wr-1',
    requestCode: 'REQ-1001',
    supervisorNotified: true,
  });
  assert.ok(calls[0].url.includes('phone=eq.%2B251911234567'));
  assert.equal(calls.length, 5);
});

test('syncBookingToSupabase reuses existing customer and succeeds even if notification insert fails', async () => {
  const fakeFetch: typeof fetch = async (input, init) => {
    const url = String(input);
    const method = init?.method || 'GET';

    if (method === 'GET' && url.includes('/customers?')) {
      return new Response(
        JSON.stringify([{ id: 'existing-cust', customer_code: 'CUS-009' }]),
        { status: 200 },
      );
    }
    if (method === 'POST' && url.includes('/work_requests?')) {
      const body = JSON.parse(String(init?.body || '{}'));
      assert.equal(body.customer_id, 'existing-cust');
      return new Response(
        JSON.stringify([{ id: 'wr-2', request_code: 'REQ-1002' }]),
        { status: 201 },
      );
    }
    if (method === 'POST' && url.includes('/notifications')) {
      return new Response('check constraint violation', { status: 400 });
    }
    return new Response('Unexpected call', { status: 500 });
  };

  const res = await syncBookingToSupabase(
    {
      url: 'https://proj.supabase.co',
      serviceRoleKey: 'test-key',
    },
    {
      customerName: 'Dawit',
      phone: '+251911000111',
      city: 'Addis Ababa',
      neighborhood: 'Yeka',
      propertyType: 'Apartment',
      serviceType: 'individual',
      selectedServices: [],
      description: 'Door lock stuck.',
      priority: 'Flexible',
    },
    fakeFetch,
  );

  assert.equal(res.customerId, 'existing-cust');
  assert.equal(res.requestCode, 'REQ-1002');
  assert.equal(res.supervisorNotified, false);
});
