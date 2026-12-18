export interface ServiceAreaNeighborhood {
  name: string;
  subCity: string;
  status: 'active' | 'limited' | 'planned';
}

export interface ServiceAreaCity {
  city: string;
  region: string;
  status: 'active' | 'planned';
  neighborhoods: ServiceAreaNeighborhood[];
}

export interface MembershipPlanConfig {
  id: string;
  name: string;
  audience: string;
  summary: string;
  visitsPerYear: number | null;
  visitDurationHours: number | null;
  priceEtb: number | null;
  billingCycle: 'Monthly' | 'Quarterly' | 'Annual' | 'Custom';
  schedulingPriority: string;
  inspectionIncluded: boolean;
  supportChannel: string;
  additionalDiscountNote: string;
  includedLabor: string[];
  serviceCategories: string[];
  termsAndExclusions: string[];
  recommendedForSize: 'apartment' | 'medium_home' | 'villa_compound';
}

export interface RecommendationInput {
  propertySize: 'studio_1br' | '2_3br' | '4br_villa' | 'commercial';
  propertyType: 'apartment' | 'townhouse' | 'villa' | 'office';
  requirementsCount: number;
  visitFrequency: 'one_time' | 'quarterly' | 'monthly' | 'biweekly';
  budgetPreference: 'essential' | 'balanced' | 'comprehensive';
}

export interface RecommendationResult {
  recommendedMode: 'individual' | 'membership';
  recommendedPlanId: string | null;
  recommendedPlanName: string;
  rationale: string;
}

export function normalizeEthiopianPhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('+251')) {
    const rest = cleaned.slice(4);
    if (/^[79]\d{8}$/.test(rest)) {
      return `+251${rest}`;
    }
    return '';
  }
  if (cleaned.startsWith('251')) {
    const rest = cleaned.slice(3);
    if (/^[79]\d{8}$/.test(rest)) {
      return `+251${rest}`;
    }
    return '';
  }
  if (cleaned.startsWith('0')) {
    const rest = cleaned.slice(1);
    if (/^[79]\d{8}$/.test(rest)) {
      return `+251${rest}`;
    }
    return '';
  }
  if (/^[79]\d{8}$/.test(cleaned)) {
    return `+251${cleaned}`;
  }
  return '';
}

export function formatEthiopianPhoneDisplay(normalized: string): string {
  if (!/^\+251[79]\d{8}$/.test(normalized)) return normalized;
  return `+251 ${normalized.slice(4, 6)} ${normalized.slice(6, 9)} ${normalized.slice(9, 13)}`;
}

export function isValidEthiopianPhone(raw: string): boolean {
  return normalizeEthiopianPhone(raw) !== '';
}

export interface ProjectShowcaseItem {
  id: string;
  titleEn: string;
  titleAm: string;
  neighborhood: string;
  city: string;
  serviceCategory: string;
  summaryEn: string;
  summaryAm: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  completionDate: string;
}

export interface AvailabilityResult {
  available: boolean;
  status: 'active' | 'limited' | 'planned' | 'not_listed';
  city: string;
  neighborhood: string;
  headline: string;
  detail: string;
}

export function checkServiceAvailability(
  areas: ServiceAreaCity[],
  city: string,
  neighborhood: string,
  lang: 'en' | 'am' = 'en',
): AvailabilityResult {
  const matchedCity = areas.find(
    (c) => c.city.toLowerCase() === city.trim().toLowerCase(),
  );
  if (!matchedCity) {
    return {
      available: false,
      status: 'not_listed',
      city,
      neighborhood,
      headline: lang === 'am' ? 'የማስፋፊያ መጠባበቂያ ዝርዝር' : 'Expansion Waitlist',
      detail:
        lang === 'am'
          ? `በአሁኑ ጊዜ የመኖሪያ ቤት ጉብኝቶችን በአዲስ አበባ እናዘጋጃለን። ጥያቄዎን ያስገቡና ቦልድፊክስ ወደ ${city || 'አካባቢዎ'} ሲስፋፋ እናሳውቅዎታለን።`
          : `We currently coordinate scheduled residential visits in Addis Ababa. Submit an enquiry and we will notify you as Boldfix expands to ${city || 'your area'}.`,
    };
  }

  if (matchedCity.status === 'planned') {
    return {
      available: false,
      status: 'planned',
      city: matchedCity.city,
      neighborhood,
      headline:
        lang === 'am'
          ? `${matchedCity.city} — ቀጣይ የማስፋፊያ ከተማ`
          : `${matchedCity.city} — Upcoming Expansion`,
      detail:
        lang === 'am'
          ? `ቦልድፊክስ በ${matchedCity.city} አገልግሎት ለመጀመር በዝግጅት ላይ ነው። ፍላጎትዎን መመዝገብ ወይም የንግድ ድርጅት ግምገማ መጠየቅ ይችላሉ።`
          : `Boldfix is preparing operations in ${matchedCity.city}. You can register interest or request a commercial assessment.`,
    };
  }

  const matchedNeighborhood = matchedCity.neighborhoods.find(
    (n) => n.name.toLowerCase() === neighborhood.trim().toLowerCase(),
  );

  if (!matchedNeighborhood) {
    return {
      available: true,
      status: 'limited',
      city: matchedCity.city,
      neighborhood,
      headline:
        lang === 'am'
          ? `የአዲስ አበባ ሽፋን — ${neighborhood || 'የተመረጠ አካባቢ'}`
          : `Addis Ababa Coverage — ${neighborhood || 'Selected Area'}`,
      detail:
        lang === 'am'
          ? `በ${matchedCity.city} ውስጥ ያሉ መኖሪያ ቤቶችን እናገለግላለን። የስምሪት ቡድናችን ቀጠሮ እንዲያረጋግጥ ነጻ የቤት ግምገማ ይዘዙ።`
          : `We serve residential properties across ${matchedCity.city}. Book a free home assessment so our dispatch team can confirm scheduling in your neighborhood.`,
    };
  }

  if (matchedNeighborhood.status === 'active') {
    return {
      available: true,
      status: 'active',
      city: matchedCity.city,
      neighborhood: matchedNeighborhood.name,
      headline:
        lang === 'am'
          ? `በ${matchedNeighborhood.name} (${matchedCity.city}) አገልግሎት አለ`
          : `Available in ${matchedNeighborhood.name}, ${matchedCity.city}`,
      detail:
        lang === 'am'
          ? `${matchedNeighborhood.subCity} ክፍለ ከተማ በንቁ የአዲስ አበባ አገልግሎት ክልላችን ውስጥ ነው። ነጻ የቤት ግምገማ ወይም ነጠላ ጥገና ይዘዙ።`
          : `${matchedNeighborhood.subCity} sub-city is within our active Addis Ababa service zone. Book a free home assessment or request an individual service.`,
    };
  }

  return {
    available: matchedNeighborhood.status === 'limited',
    status: matchedNeighborhood.status,
    city: matchedCity.city,
    neighborhood: matchedNeighborhood.name,
    headline:
      matchedNeighborhood.status === 'limited'
        ? lang === 'am'
          ? `በ${matchedNeighborhood.name} የተደራጀ የቀጠሮ አገልግሎት`
          : `Scheduled Visits in ${matchedNeighborhood.name}`
        : lang === 'am'
          ? `${matchedNeighborhood.name} — የማስፋፊያ ወረፋ`
          : `${matchedNeighborhood.name} — Expansion Queue`,
    detail:
      matchedNeighborhood.status === 'limited'
        ? lang === 'am'
          ? `በ${matchedNeighborhood.name} (${matchedNeighborhood.subCity}) የተቀናጁ የባለሙያ ጉዞዎችን እናዘጋጃለን። ቀጠሮ ለመያዝ ጥያቄዎን ያስገቡ።`
          : `We coordinate grouped technician routes in ${matchedNeighborhood.name} (${matchedNeighborhood.subCity}). Submit your request to schedule a visit.`
        : lang === 'am'
          ? `ወደ ${matchedNeighborhood.name} ቋሚ ሽፋን እያሰፋን ነው። ቅድሚያ እንዲደርስዎ ዝርዝርዎን ያጋሩ።`
          : `We are expanding dedicated coverage to ${matchedNeighborhood.name}. Share your details to be notified first.`,
  };
}

export function formatEtb(
  amount: number | null | undefined,
  lang: 'en' | 'am' = 'en',
): string {
  if (amount === null || amount === undefined || amount <= 0) {
    return lang === 'am' ? 'ግልጽ የብር (ETB) ዋጋ' : 'Custom ETB quote';
  }
  return `ETB ${Math.round(amount).toLocaleString('en-US')}`;
}

export function calculateInvoiceSummary(invoice: {
  amountEtb: number;
  paidVerifiedEtb: number;
  refundedEtb: number;
}) {
  const netPaid = Math.max(0, invoice.paidVerifiedEtb - invoice.refundedEtb);
  const outstandingEtb = Math.max(0, invoice.amountEtb - netPaid);
  return {
    amountEtb: invoice.amountEtb,
    paidVerifiedEtb: invoice.paidVerifiedEtb,
    refundedEtb: invoice.refundedEtb,
    netPaidEtb: netPaid,
    outstandingEtb,
    isSettled: outstandingEtb === 0 && invoice.amountEtb > 0,
  };
}

export function recommendMembershipPlan(
  input: RecommendationInput,
  plans: MembershipPlanConfig[],
  lang: 'en' | 'am' = 'en',
): RecommendationResult {
  if (input.visitFrequency === 'one_time' && input.requirementsCount <= 2) {
    return {
      recommendedMode: 'individual',
      recommendedPlanId: null,
      recommendedPlanName:
        lang === 'am' ? 'ነጠላ የአገልግሎት ጥያቄ' : 'Individual Service Request',
      rationale:
        lang === 'am'
          ? 'ለአንድ ጊዜ አነስተኛ ስራዎች ነጠላ አገልግሎት ወይም ነጻ የቤት ግምገማ ማዘዝ ያለ ቋሚ ውል ግልጽ የብር (ETB) ዋጋ ይሰጥዎታል።'
          : 'With a focused one-time task list, booking an individual service or free home assessment gives you transparent per-job pricing without a recurring commitment.',
    };
  }

  let targetTier: 'essential' | 'complete' | 'premium' = 'essential';
  if (
    input.propertySize === '4br_villa' ||
    input.propertyType === 'villa' ||
    input.propertyType === 'office' ||
    input.visitFrequency === 'biweekly' ||
    input.requirementsCount >= 8 ||
    input.budgetPreference === 'comprehensive'
  ) {
    targetTier = 'premium';
  } else if (
    input.propertySize === '2_3br' ||
    input.visitFrequency === 'monthly' ||
    input.requirementsCount >= 4 ||
    input.budgetPreference === 'balanced'
  ) {
    targetTier = 'complete';
  }

  const matched =
    plans.find((p) => p.id.includes(targetTier)) ||
    plans[Math.min(plans.length - 1, targetTier === 'essential' ? 0 : targetTier === 'complete' ? 1 : 2)];

  if (!matched) {
    return {
      recommendedMode: 'individual',
      recommendedPlanId: null,
      recommendedPlanName: lang === 'am' ? 'ነጻ የቤት ግምገማ' : 'Free Home Assessment',
      rationale:
        lang === 'am'
          ? 'አስተባባሪያችን ቤትዎን ገምግሞ ትክክለኛ የብር (ETB) ግምት እንዲያዘጋጅ ያለ ምንም ግዴታ በነጻ የቤት ግምገማ ይጀምሩ።'
          : 'Start with a no-obligation home assessment so our coordinator can scope your property and prepare an exact Ethiopian Birr estimate.',
    };
  }

  const amPlanNames: Record<string, string> = {
    'essential-home-care': 'መሰረታዊ የቤት እንክብካቤ',
    'complete-home-care': 'ሙሉ የቤት እንክብካቤ',
    'premium-home-care': 'ልዩ የቤት እንክብካቤ',
  };

  return {
    recommendedMode: 'membership',
    recommendedPlanId: matched.id,
    recommendedPlanName: lang === 'am' ? amPlanNames[matched.id] || matched.name : matched.name,
    rationale:
      lang === 'am'
        ? `ለመኖሪያ ቤትዎ (${input.requirementsCount} የጥገና ስራዎች እና የቀጠሮ ፍላጎት) በተመጣጣኝ ሁኔታ የተዘጋጀ ፓኬጅ ነው።`
        : `Suited to a ${input.propertyType.replace('_', ' ')} with ${input.requirementsCount} maintenance items and ${input.visitFrequency.replace('_', ' ')} care expectations.`,
  };
}

export function generateEnquiryReference(date = new Date(), suffixNum?: number): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const code =
    suffixNum !== undefined
      ? String(suffixNum).padStart(4, '0').slice(-4)
      : String(Math.floor(1000 + Math.random() * 9000));
  return `BFX-${year}${month}${day}-${code}`;
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  params: {
    referenceCode?: string;
    customerName?: string;
    neighborhood?: string;
    serviceSummary?: string;
    templatePrefix?: string;
  },
): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  if (!digits) return '';
  const lines = [
    params.templatePrefix || 'Hello Boldfix Handyman Service,',
    params.referenceCode ? `Reference: ${params.referenceCode}` : '',
    params.customerName ? `Name: ${params.customerName}` : '',
    params.neighborhood ? `Area: ${params.neighborhood}, Addis Ababa` : '',
    params.serviceSummary ? `Request: ${params.serviceSummary}` : '',
  ].filter(Boolean);
  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${digits}?text=${text}`;
}

export interface BookingStep1Input {
  customerName: string;
  phone: string;
  email: string;
  city: string;
  neighborhood: string;
  propertyType: string;
}

export function validateBookingStep1(
  data: BookingStep1Input,
  lang: 'en' | 'am' = 'en',
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.customerName.trim() || data.customerName.trim().length < 2) {
    errors.customerName =
      lang === 'am' ? 'እባክዎ ሙሉ ስምዎን ያስገቡ።' : 'Please enter your full name.';
  }
  if (!isValidEthiopianPhone(data.phone)) {
    errors.phone =
      lang === 'am'
        ? 'እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር (+251 9... ወይም 09...) ያስገቡ።'
        : 'Enter a valid Ethiopian mobile number (e.g. +251 91 123 4567 or 0911234567).';
  }
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email =
      lang === 'am'
        ? 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ ወይም ባዶ ይተዉት።'
        : 'Please enter a valid email address or leave this field blank.';
  }
  if (!data.city.trim()) {
    errors.city = lang === 'am' ? 'እባክዎ ከተማ ይምረጡ።' : 'Please select your city.';
  }
  if (!data.neighborhood.trim()) {
    errors.neighborhood =
      lang === 'am'
        ? 'እባክዎ ሰፈርዎን ይምረጡ ወይም ያስገቡ።'
        : 'Please select or enter your neighborhood.';
  }
  if (!data.propertyType.trim()) {
    errors.propertyType =
      lang === 'am' ? 'እባክዎ የንብረት አይነት ይምረጡ።' : 'Please select your property type.';
  }
  return errors;
}

export interface BookingStep2Input {
  selectedServices: Array<{ categorySlug: string; categoryTitle: string; problem: string }>;
  description: string;
}

export function validateBookingStep2(
  data: BookingStep2Input,
  lang: 'en' | 'am' = 'en',
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (data.selectedServices.length === 0) {
    errors.selectedServices =
      lang === 'am'
        ? 'እባክዎ ቢያንስ አንድ የአገልግሎት ዘርፍ ይምረጡ።'
        : 'Please select at least one service category.';
  }
  if (!data.description.trim() || data.description.trim().length < 10) {
    errors.description =
      lang === 'am'
        ? 'እባክዎ ምን ጥገና እንደሚያስፈልግ ቢያንስ በ10 ፊደላት ይግለጹ።'
        : 'Please describe what needs attention (at least 10 characters).';
  }
  return errors;
}
