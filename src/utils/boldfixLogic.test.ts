import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateInvoiceSummary,
  checkServiceAvailability,
  formatEtb,
  formatEthiopianPhoneDisplay,
  generateEnquiryReference,
  isValidEthiopianPhone,
  normalizeEthiopianPhone,
  recommendMembershipPlan,
  validateBookingStep1,
  validateBookingStep2,
  type MembershipPlanConfig,
  type ServiceAreaCity,
} from './boldfixLogic';

const sampleAreas: ServiceAreaCity[] = [
  {
    city: 'Addis Ababa',
    region: 'Addis Ababa',
    status: 'active',
    neighborhoods: [
      { name: 'Bole', subCity: 'Bole', status: 'active' },
      { name: 'Sarbet', subCity: 'Nifas Silk-Lafto', status: 'active' },
      { name: 'Ayat', subCity: 'Lemi Kura', status: 'limited' },
    ],
  },
  {
    city: 'Hawassa',
    region: 'Sidama',
    status: 'planned',
    neighborhoods: [],
  },
];

const samplePlans: MembershipPlanConfig[] = [
  {
    id: 'essential-home-care',
    name: 'Essential Home Care',
    audience: 'Apartments & studios',
    summary: 'Core upkeep.',
    visitsPerYear: 4,
    visitDurationHours: 2,
    priceEtb: null,
    billingCycle: 'Annual',
    schedulingPriority: 'Standard',
    inspectionIncluded: false,
    supportChannel: 'Portal & WhatsApp',
    additionalDiscountNote: 'Configurable',
    includedLabor: [],
    serviceCategories: ['Plumbing'],
    termsAndExclusions: [],
    recommendedForSize: 'apartment',
  },
  {
    id: 'complete-home-care',
    name: 'Complete Home Care',
    audience: 'Family homes',
    summary: 'Regular scheduled care.',
    visitsPerYear: 12,
    visitDurationHours: 3,
    priceEtb: 18500,
    billingCycle: 'Annual',
    schedulingPriority: 'Priority',
    inspectionIncluded: true,
    supportChannel: 'Dedicated coordinator',
    additionalDiscountNote: 'Configurable',
    includedLabor: [],
    serviceCategories: ['Plumbing', 'Electrical'],
    termsAndExclusions: [],
    recommendedForSize: 'medium_home',
  },
  {
    id: 'premium-home-care',
    name: 'Premium Home Care',
    audience: 'Villas & compounds',
    summary: 'Full property stewardship.',
    visitsPerYear: 24,
    visitDurationHours: 4,
    priceEtb: null,
    billingCycle: 'Annual',
    schedulingPriority: 'Same-week priority',
    inspectionIncluded: true,
    supportChannel: 'Dedicated lead technician',
    additionalDiscountNote: 'Configurable',
    includedLabor: [],
    serviceCategories: ['All categories'],
    termsAndExclusions: [],
    recommendedForSize: 'villa_compound',
  },
];

test('normalizes and validates Ethiopian phone numbers (+251 and 09/07)', () => {
  assert.equal(normalizeEthiopianPhone('0911 234 567'), '+251911234567');
  assert.equal(normalizeEthiopianPhone('+251 71 234 5678'), '+251712345678');
  assert.equal(normalizeEthiopianPhone('251911223344'), '+251911223344');
  assert.equal(isValidEthiopianPhone('0911234567'), true);
  assert.equal(isValidEthiopianPhone('12345'), false);
  assert.equal(formatEthiopianPhoneDisplay('+251911234567'), '+251 91 123 4567');
});

test('checks service availability accurately across Addis Ababa and expansion cities', () => {
  const bole = checkServiceAvailability(sampleAreas, 'Addis Ababa', 'Bole');
  assert.equal(bole.available, true);
  assert.equal(bole.status, 'active');

  const ayat = checkServiceAvailability(sampleAreas, 'Addis Ababa', 'Ayat');
  assert.equal(ayat.available, true);
  assert.equal(ayat.status, 'limited');

  const hawassa = checkServiceAvailability(sampleAreas, 'Hawassa', '');
  assert.equal(hawassa.available, false);
  assert.equal(hawassa.status, 'planned');
});

test('formats ETB amounts cleanly without inventing numbers when unset', () => {
  assert.equal(formatEtb(18500), 'ETB 18,500');
  assert.equal(formatEtb(null), 'Custom ETB quote');
  assert.equal(formatEtb(0), 'Custom ETB quote');
});

test('computes invoice balance accounting for verified payments and refunds', () => {
  const summary = calculateInvoiceSummary({
    amountEtb: 12000,
    paidVerifiedEtb: 7000,
    refundedEtb: 1000,
  });
  assert.equal(summary.netPaidEtb, 6000);
  assert.equal(summary.outstandingEtb, 6000);
  assert.equal(summary.isSettled, false);
});

test('recommends individual service vs membership plans based on property inputs', () => {
  const oneOff = recommendMembershipPlan(
    {
      propertySize: 'studio_1br',
      propertyType: 'apartment',
      requirementsCount: 1,
      visitFrequency: 'one_time',
      budgetPreference: 'essential',
    },
    samplePlans,
  );
  assert.equal(oneOff.recommendedMode, 'individual');

  const villa = recommendMembershipPlan(
    {
      propertySize: '4br_villa',
      propertyType: 'villa',
      requirementsCount: 10,
      visitFrequency: 'monthly',
      budgetPreference: 'comprehensive',
    },
    samplePlans,
  );
  assert.equal(villa.recommendedMode, 'membership');
  assert.equal(villa.recommendedPlanId, 'premium-home-care');
});

test('generates deterministic enquiry reference and WhatsApp URL', () => {
  const ref = generateEnquiryReference(new Date('2026-12-14T10:00:00Z'), 4821);
  assert.equal(ref, 'BFX-20261214-4821');

  const wa = buildWhatsAppUrl('+251 91 000 0000', {
    referenceCode: ref,
    customerName: 'Dawit Bekele',
    neighborhood: 'Bole',
  });
  assert.ok(wa.startsWith('https://wa.me/251910000000?text='));
  assert.ok(wa.includes('BFX-20261214-4821'));
});

test('validates booking steps 1 and 2 strictly', () => {
  const step1Bad = validateBookingStep1({
    customerName: 'A',
    phone: '011',
    email: 'bad-email',
    city: '',
    neighborhood: '',
    propertyType: '',
  });
  assert.ok(step1Bad.customerName);
  assert.ok(step1Bad.phone);
  assert.ok(step1Bad.email);

  const step2Bad = validateBookingStep2({
    selectedServices: [],
    description: 'short',
  });
  assert.ok(step2Bad.selectedServices);
  assert.ok(step2Bad.description);
});

test('supports Amharic localized outputs when lang is am', () => {
  assert.equal(formatEtb(null, 'am'), 'ግልጽ የብር (ETB) ዋጋ');
  const boleAm = checkServiceAvailability(sampleAreas, 'Addis Ababa', 'Bole', 'am');
  assert.equal(boleAm.available, true);
  assert.ok(boleAm.headline.includes('Bole'));

  const step1Am = validateBookingStep1(
    {
      customerName: '',
      phone: '123',
      email: '',
      city: '',
      neighborhood: '',
      propertyType: '',
    },
    'am',
  );
  assert.ok(step1Am.customerName.includes('ስም'));
});

