import type {
  MembershipPlanConfig,
  ProjectShowcaseItem,
  ServiceAreaCity,
} from '../utils/boldfixLogic.ts';

export interface SiteBusinessConfig {
  companyName: string;
  tagline: string;
  defaultCity: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  officeAddress: string;
  workingHours: string;
  googleBusinessProfileUrl: string;
  smsProviderStatus: string;
  paymentInstructions: {
    telebirrLabel: string;
    telebirrAccount: string;
    cbeBirrLabel: string;
    cbeBirrAccount: string;
    bankTransferLabel: string;
    bankAccountDetails: string;
    verificationNote: string;
  };
}

export const DEFAULT_BUSINESS_CONFIG: SiteBusinessConfig = {
  companyName: 'Boldfix Handyman Services',
  tagline: 'One Call. The Bold Fix. — One trusted partner for everything your home needs.',
  defaultCity: 'Addis Ababa',
  phoneDisplay: '+251 94 471 5995',
  whatsappNumber: '+251944715995',
  whatsappDefaultMessage:
    'Hello Boldfix Handyman Services, I would like to discuss a home maintenance request in Addis Ababa.',
  email: 'boldfixhandy@gmail.com',
  officeAddress: 'Wesen Road, Lamberet, Addis Ababa 1000, Ethiopia (2RFF+VF)',
  workingHours: 'Mon – Sat · 8:30 AM – 5:30 PM EAT (Africa/Addis_Ababa)',
  googleBusinessProfileUrl:
    'https://www.google.com/maps/place/Boldfix+Handyman+Services/@9.024739,38.8236771,17z/data=!3m1!4b1!4m6!3m5!1s0xa7a76abfe4376241:0xee24ad5d0f41e3f8!8m2!3d9.024739!4d38.8236771',
  smsProviderStatus: 'Configurable SMS webhook architecture ready (requires provider API credentials)',
  paymentInstructions: {
    telebirrLabel: 'Telebirr Merchant / Wallet',
    telebirrAccount: 'Configure Telebirr merchant ID or phone in Admin Console',
    cbeBirrLabel: 'CBE Birr',
    cbeBirrAccount: 'Configure CBE Birr short code / account in Admin Console',
    bankTransferLabel: 'Commercial Bank / Local Bank Transfer',
    bankAccountDetails: 'Configure ETB bank account & branch details in Admin Console',
    verificationNote:
      'Submit your payment reference or upload a receipt screenshot below. Payments are marked Verified after our accounts team confirms receipt.',
  },
};

export const DEFAULT_SERVICE_AREAS: ServiceAreaCity[] = [
  {
    city: 'Addis Ababa',
    region: 'Addis Ababa City Administration',
    status: 'active',
    neighborhoods: [
      { name: 'Bole', subCity: 'Bole', status: 'active' },
      { name: 'Lamberet', subCity: 'Yeka', status: 'active' },
      { name: 'Kotebe', subCity: 'Yeka', status: 'active' },
      { name: 'Old Airport', subCity: 'Nifas Silk-Lafto', status: 'active' },
      { name: 'Sarbet', subCity: 'Nifas Silk-Lafto', status: 'active' },
      { name: 'Kazanchis', subCity: 'Kirkos', status: 'active' },
      { name: 'Bisrate Gabriel', subCity: 'Nifas Silk-Lafto', status: 'active' },
      { name: 'CMC', subCity: 'Yeka / Lemi Kura', status: 'active' },
      { name: 'Megenagna', subCity: 'Yeka', status: 'active' },
      { name: 'Gerji', subCity: 'Bole', status: 'active' },
      { name: 'Piassa', subCity: 'Arada', status: 'active' },
      { name: 'Lideta', subCity: 'Lideta', status: 'active' },
      { name: 'Summit', subCity: 'Lemi Kura', status: 'limited' },
      { name: 'Ayat', subCity: 'Lemi Kura', status: 'limited' },
      { name: 'Lebu', subCity: 'Nifas Silk-Lafto', status: 'limited' },
    ],
  },
  {
    city: 'Bishoftu',
    region: 'Oromia (Planned Expansion)',
    status: 'planned',
    neighborhoods: [{ name: 'Central Bishoftu', subCity: 'City Center', status: 'planned' }],
  },
  {
    city: 'Adama',
    region: 'Oromia (Planned Expansion)',
    status: 'planned',
    neighborhoods: [{ name: 'Central Adama', subCity: 'City Center', status: 'planned' }],
  },
  {
    city: 'Hawassa',
    region: 'Sidama (Planned Expansion)',
    status: 'planned',
    neighborhoods: [{ name: 'Tabor & Lakeside', subCity: 'City Center', status: 'planned' }],
  },
  {
    city: 'Bahir Dar',
    region: 'Amhara (Planned Expansion)',
    status: 'planned',
    neighborhoods: [{ name: 'City Center', subCity: 'Lake Tana Area', status: 'planned' }],
  },
];

export const DEFAULT_PROJECT_SHOWCASES: ProjectShowcaseItem[] = [
  {
    id: 'tv-mounting-addis',
    titleEn: 'Flat-Screen TV Bracket Anchoring & Level Mounting',
    titleAm: 'የግድግዳ ቲቪ ማቆሚያ ብረት እና ቲቪ በሚዛን መስቀል',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'TV Mounting & Shelving',
    summaryEn:
      'Precision masonry drilling and heavy-duty VESA steel bracket anchoring followed by level flat-screen TV mounting above the media console.',
    summaryAm:
      'በግድግዳ ላይ ጠንካራ የቲቪ መስቀያ ብረት በልኬት ከተገጠመ በኋላ ቲቪው በውሃ ልክ (level) እና በንጽህና ተሰቅሏል።',
    beforeImageUrl: '/src/assets/images/tv_bracket_clean.jpg',
    afterImageUrl: '/src/assets/images/tv_mounting_finished_1797490301860.jpg',
    completionDate: '',
  },
  {
    id: 'smart-lock-addis',
    titleEn: 'Digital Keypad Smart Lock Installation',
    titleAm: 'ዲጂታል ስማርት የበር ቁልፍ ገጠማ',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Smart Home Installation',
    summaryEn:
      'Internal circuit wiring, mortise alignment, and finished digital keypad & fingerprint lock setup on a solid wood entry door.',
    summaryAm:
      'የውስጥ ሽቦና ቦርድ ማስተካከያ፣ እንዲሁም ዘመናዊ የጣት አሻራ እና ቁጥር ስማርት ቁልፍ በእንጨት በር ላይ በጥንቃቄ ተገጥሟል።',
    beforeImageUrl: '/assets/aistudio/photo_39_2026-12-17_00-04-15_fdb18ebd.jpg',
    afterImageUrl: '/src/assets/images/boldfix_smartlock_enhanced_1797455524167.jpg',
    completionDate: '',
  },
  {
    id: 'range-hood-addis',
    titleEn: 'Kitchen Range Hood Wiring & Commissioning',
    titleAm: 'የማዕድ ቤት የጭስ ማስወጫ (Range Hood) ገጠማ',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Kitchen & Bathroom Maintenance',
    summaryEn:
      'Wall mounting, filter latch calibration, electrical connection, and illuminated fan testing for a modern stainless kitchen hood.',
    summaryAm:
      'የግድግዳ መስቀያ፣ የማጣሪያ ማስተካከያ፣ የኤሌክትሪክ ግንኙነት እና የመብራትና የሞተር ሙከራ በማዕድ ቤት የጭስ ማስወጫ ላይ ተከናውኗል።',
    beforeImageUrl: '/src/assets/images/boldfix_kitchen_hood_enhanced_1797455523829.jpg',
    afterImageUrl: '/src/assets/images/boldfix_hero_enhanced_1797455522375.jpg',
    completionDate: '',
  },
  {
    id: 'wall-art-mounting-addis',
    titleEn: 'Precision Living Room Wall Mounting',
    titleAm: 'የሳሎን ግድግዳ ስዕል በሚዛን መስቀል',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'TV Mounting & Shelving',
    summaryEn:
      'Measured masonry anchoring and spirit-level alignment for living room wall artwork above seating with zero plaster mess.',
    summaryAm:
      'በልኬት እና በውሃ ልክ (level) የሳሎን ግድግዳ ስዕል በሶፋ በላይ በንጽህና እና በጥንካሬ ተሰቅሏል።',
    beforeImageUrl: '/assets/aistudio/photo_17_2026-12-17_00-05-25_1f35fa4e.jpg',
    afterImageUrl: '/assets/aistudio/photo_16_2026-12-17_00-05-25_16e95dcd.jpg',
    completionDate: '',
  },
  {
    id: 'door-latch-cleanup-addis',
    titleEn: 'Door Lock Machining & Clean Handover',
    titleAm: 'የበር ቁልፍ ማስተካከያ እና የንጽህና ርክክብ',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Doors & Windows',
    summaryEn:
      'Precision latch plate mortising on a hardwood entry door followed by complete floor sweep and site cleanup.',
    summaryAm:
      'በእንጨት በር ላይ ትክክለኛ የቁልፍ መቀመጫ ስራ ተሰርቶ አካባቢው ሙሉ በሙሉ ጸድቶ ተረክቧል።',
    beforeImageUrl: '/assets/aistudio/photo_17_2026-12-17_00-04-15_0033fd1c.jpg',
    afterImageUrl: '/assets/aistudio/photo_16_2026-12-17_00-04-15_bcebe58a.jpg',
    completionDate: '',
  },
  {
    id: 'office-repaint-addis',
    titleEn: 'Office Wall Puttying, Smoothing & Full Repaint',
    titleAm: 'የቢሮ ግድግዳ ልስን እና ሙሉ የቀለም እድሳት',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Painting & Finishing',
    summaryEn:
      'Putty filling of anchor marks and plaster cracks followed by two-coat interior repainting across an active commercial office.',
    summaryAm:
      'የግድግዳ ስንጥቆች እና የቆዩ ቀዳዳዎች በፑቲ ተሞልተው ለስለስ ያለ ሙሉ የቢሮ ቀለም እድሳት ተከናውኗል።',
    beforeImageUrl: '/src/assets/images/office_wall_putty_1797489563603.jpg',
    afterImageUrl: '/src/assets/images/office_painting_team_1797489565317.jpg',
    completionDate: '',
  },
  {
    id: 'fluted-wall-cladding-addis',
    titleEn: 'Fluted Timber Entrance Cladding & Glass Partition',
    titleAm: 'የመግቢያ ግድግዳ የእንጨት ፓነል እና የመስታወት በር ስራ',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Property Improvement Projects',
    summaryEn:
      'Custom timber batten sub-framing transformed with vertical fluted wood slat paneling around a frameless commercial glass entry.',
    summaryAm:
      'የእንጨት መዋቅር ዝርጋታ በዘመናዊ የእንጨት ስላት (fluted) ግድግዳ ፓነል እና በመስታወት መግቢያ በር ተሸፍኖ ተጠናቋል።',
    beforeImageUrl: '/src/assets/images/fluted_wall_framing_1797489589938.jpg',
    afterImageUrl: '/src/assets/images/fluted_wall_finished_1797489593513.jpg',
    completionDate: '',
  },
];

export const DEFAULT_MEMBERSHIP_PLANS: MembershipPlanConfig[] = [
  {
    id: 'essential-home-care',
    name: 'Essential Home Care',
    audience: 'Apartments, condos & smaller residences',
    summary:
      'Designed for households that want dependable scheduled upkeep and a single point of contact without guessing who to call.',
    visitsPerYear: 4,
    visitDurationHours: 2,
    priceEtb: null,
    billingCycle: 'Annual',
    schedulingPriority: 'Standard scheduled window',
    inspectionIncluded: true,
    supportChannel: 'Customer Portal & WhatsApp support',
    additionalDiscountNote: 'Admin-configurable member rate on extra visits',
    includedLabor: [
      '4 scheduled maintenance visits per 12-month period',
      'Labor covered for general repairs, fixtures, doors, and mounting',
      'Digital task backlog & home maintenance history in your portal',
      'Pre-quoted parts sourcing with customer approval before purchase',
    ],
    serviceCategories: [
      'Plumbing fixtures',
      'Electrical switches & lighting',
      'Doors & windows',
      'TV mounting & shelving',
      'General home maintenance',
    ],
    termsAndExclusions: [
      'Major structural renovations and municipal-permitted work require separate specialist quotes.',
      'Replacement hardware and specialty materials are quoted transparently in ETB prior to purchase.',
      'Exact ETB package pricing is finalized by Boldfix administration.',
    ],
    recommendedForSize: 'apartment',
  },
  {
    id: 'complete-home-care',
    name: 'Complete Home Care',
    audience: 'Family homes & multi-bedroom residences',
    summary:
      'Our balanced ongoing care plan for active Addis Ababa households that want regular visits, preventive checklists, and priority scheduling.',
    visitsPerYear: 12,
    visitDurationHours: 3,
    priceEtb: null,
    billingCycle: 'Annual',
    schedulingPriority: 'Priority scheduling window',
    inspectionIncluded: true,
    supportChannel: 'Dedicated coordinator + Portal & WhatsApp',
    additionalDiscountNote: 'Admin-configurable member discount on larger projects',
    includedLabor: [
      '12 scheduled maintenance visits per year (monthly cadence)',
      'Annual pre-Kiremt preventive home walkthrough & seal check',
      'Consistent technician familiarity with your home layout & fixtures',
      'Priority quotation turnaround for specialist partner trades',
    ],
    serviceCategories: [
      'All core handyman & carpentry categories',
      'Kitchen & bathroom upkeep',
      'Painting touch-ups & wall repairs',
      'Smart home device mounting',
      'Preventive seasonal checks',
    ],
    termsAndExclusions: [
      'Unused visits and rollover windows follow the active Boldfix membership terms.',
      'Heavy construction, major roof replacement, and full rewiring are scoped separately.',
      'Exact ETB package pricing is configurable through the Boldfix Admin Console.',
    ],
    recommendedForSize: 'medium_home',
  },
  {
    id: 'premium-home-care',
    name: 'Premium Home Care',
    audience: 'Large villas, compounds & diaspora-managed estates',
    summary:
      'Comprehensive property stewardship with frequent visits, proactive compound checks, and coordinated project oversight.',
    visitsPerYear: 24,
    visitDurationHours: 4,
    priceEtb: null,
    billingCycle: 'Annual',
    schedulingPriority: 'Priority same-week scheduling',
    inspectionIncluded: true,
    supportChannel: 'Dedicated coordinator, photo reports & WhatsApp updates',
    additionalDiscountNote: 'Admin-configurable preferred rates on improvements',
    includedLabor: [
      '24 scheduled maintenance visits per year (bi-weekly cadence)',
      'Bi-annual preventive plumbing, tank, roof drain & hardware audit',
      'Photo-documented progress updates ideal for remote or busy owners',
      'Coordinated supervision for specialist electrical, painting & carpentry partners',
    ],
    serviceCategories: [
      'All 14 Boldfix residential & compound categories',
      'Preventive maintenance audits',
      'Property improvement coordination',
      'Multi-property support options',
    ],
    termsAndExclusions: [
      'Covers residential maintenance labor within included visit hours.',
      'Third-party specialist permits or architectural materials are quoted transparently in ETB.',
      'Exact ETB package pricing is set and updated by Boldfix administration.',
    ],
    recommendedForSize: 'villa_compound',
  },
];

export const MEMBERSHIP_PLANS_AM: Record<
  string,
  {
    name: string;
    audience: string;
    summary: string;
    billingCycle: string;
    schedulingPriority: string;
    supportChannel: string;
    additionalDiscountNote: string;
    includedLabor: string[];
    termsAndExclusions: string[];
  }
> = {
  'essential-home-care': {
    name: 'መሰረታዊ የቤት እንክብካቤ',
    audience: 'አፓርታማዎች፣ ኮንዶሚኒየሞች እና አነስተኛ መኖሪያ ቤቶች',
    summary: 'በየጊዜው መደበኛ ጥገና እና አንድ የታመነ አድራሻ ለሚፈልጉ ቤተሰቦች የተዘጋጀ።',
    billingCycle: 'ዓመታዊ',
    schedulingPriority: 'መደበኛ የቀጠሮ መርሐግብር',
    supportChannel: 'የደንበኛ ፖርታል እና ዋትስአፕ',
    additionalDiscountNote: 'ለተጨማሪ ጉብኝቶች በአስተዳዳሪ የሚወሰን የአባልነት ዋጋ',
    includedLabor: [
      'በ12 ወራት ውስጥ 4 የተያዙ የጥገና ጉብኝቶች',
      'ለአጠቃላይ ጥገናዎች፣ ቧንቧ፣ በር እና ግድግዳ ሰቀላ የሰው ኃይል ሽፋን',
      'በፖርታልዎ ውስጥ የዲጂታል ስራ ዝርዝር እና የቤት ጥገና ታሪክ',
      'ከግዢ በፊት በደንበኛ የሚጸድቅ ግልጽ የእቃ ዋጋ ግምት',
    ],
    termsAndExclusions: [
      'ዋና የህንጻ ማሻሻያዎች እና የማዘጋጃ ቤት ፈቃድ የሚጠይቁ ስራዎች የተለየ የባለሙያ ግምት ያስፈልጋቸዋል።',
      'የሚቀየሩ ዕቃዎች ከመገዛታቸው በፊት በኢትዮጵያ ብር (ETB) ግልጽ ዋጋ ይቀርባሉ።',
      'ትክክለኛ የETB ፓኬጅ ዋጋ በቦልድፊክስ አስተዳደር ይወሰናል።',
    ],
  },
  'complete-home-care': {
    name: 'ሙሉ የቤት እንክብካቤ',
    audience: 'የቤተሰብ መኖሪያ ቤቶች እና ባለብዙ መኝታ ቤቶች',
    summary: 'መደበኛ ወርሃዊ ጉብኝት፣ የቅድመ ጥንቃቄ ፍተሻ እና ቅድሚያ ቀጠሮ ለሚፈልጉ የአዲስ አበባ ቤተሰቦች።',
    billingCycle: 'ዓመታዊ',
    schedulingPriority: 'ቅድሚያ የሚሰጠው የቀጠሮ መርሐግብር',
    supportChannel: 'ልዩ አስተባባሪ + ፖርታል እና ዋትስአፕ',
    additionalDiscountNote: 'ለትላልቅ ፕሮጀክቶች በአስተዳዳሪ የሚወሰን የአባልነት ቅናሽ',
    includedLabor: [
      'በዓመት 12 የተያዙ የጥገና ጉብኝቶች (ወርሃዊ)',
      'ከክረምት በፊት ዓመታዊ የቅድመ-ጥንቃቄ ፍተሻ እና የዝናብ መከላከያ ማረጋገጫ',
      'የቤትዎን አቀማመጥ እና መገጣጠሚያዎች የሚያውቅ ቋሚ ባለሙያ',
      'ለልዩ ባለሙያ ስራዎች ፈጣን የዋጋ ግምት ዝግጅት',
    ],
    termsAndExclusions: [
      'ያልተጠቀሙባቸው ጉብኝቶች በንቁ የቦልድፊክስ አባልነት ደንብ መሰረት ይስተናገዳሉ።',
      'ከባድ ግንባታ፣ ሙሉ ጣሪያ መቀየር እና ሙሉ የኤሌክትሪክ ዝርጋታ በተለየ ይታያሉ።',
      'ትክክለኛ የETB ፓኬጅ ዋጋ በቦልድፊክስ አስተዳደር ይዘጋጃል።',
    ],
  },
  'premium-home-care': {
    name: 'ልዩ የቤት እንክብካቤ',
    audience: 'ትላልቅ ቪላዎች፣ ግቢዎች እና በዲያስፖራ የሚተዳደሩ ንብረቶች',
    summary: 'ተደጋጋሚ ጉብኝት፣ የግቢ ፍተሻ እና በፎቶ የተደገፈ የፕሮጀክት ክትትል የሚሰጥ ሙሉ የንብረት እንክብካቤ።',
    billingCycle: 'ዓመታዊ',
    schedulingPriority: 'በሳምንቱ ውስጥ ቅድሚያ የሚሰጠው ቀጠሮ',
    supportChannel: 'ልዩ አስተባባሪ፣ የፎቶ ሪፖርት እና የዋትስአፕ መረጃ',
    additionalDiscountNote: 'ለማሻሻያ ፕሮጀክቶች በአስተዳዳሪ የሚወሰን ልዩ ዋጋ',
    includedLabor: [
      'በዓመት 24 የተያዙ የጥገና ጉብኝቶች (በየሁለት ሳምንቱ)',
      'በዓመት ሁለት ጊዜ የቧንቧ፣ የውሃ ታንከር፣ የጣሪያ ቦይ እና የቁሳቁስ ፍተሻ',
      'በውጭ ለሚኖሩ ወይም ስራ ለሚበዛባቸው ባለቤቶች በፎቶ የተደገፈ ሪፖርት',
      'ለልዩ ኤሌክትሪክ፣ ቀለም እና የእንጨት ስራ አጋሮች የተቀናጀ ክትትል',
    ],
    termsAndExclusions: [
      'በተካተቱ የጉብኝት ሰዓታት ውስጥ የመኖሪያ ቤት የጥገና የሰው ኃይልን ይሸፍናል።',
      'የሶስተኛ ወገን ልዩ ፈቃዶች ወይም የህንጻ ቁሳቁሶች በግልጽ በETB ይተመናሉ።',
      'ትክክለኛ የETB ፓኬጅ ዋጋ በቦልድፊክስ አስተዳደር ይወሰናል።',
    ],
  },
};

export const DEFAULT_FAQS = [
  {
    category: 'Getting Started',
    question: 'Do I have to sign up for a membership to use Boldfix?',
    answer:
      'No. You can book a one-time individual service, request a free home assessment, or choose an ongoing Home Care plan if regular visits suit your household better.',
  },
  {
    category: 'Getting Started',
    question: 'What happens during a Free Home Assessment?',
    answer:
      'A Boldfix specialist walks through your home (or reviews your list remotely with photos) to document repairs, answer questions, and give you a transparent Ethiopian Birr quotation or package recommendation with zero obligation.',
  },
  {
    category: 'Service Scope',
    question: 'Which tasks do Boldfix technicians handle directly vs with specialist partners?',
    answer:
      'General plumbing fixtures, indoor electrical fixtures, carpentry, doors, windows, drywall/plaster repairs, painting touch-ups, TV mounting, furniture assembly, and preventive checks are handled directly by Boldfix. Specialized high-voltage panels, major structural renovations, or municipal utility tie-ins are coordinated through vetted licensed partners.',
  },
  {
    category: 'Pricing & Payments',
    question: 'How does pricing and payment work in Ethiopia?',
    answer:
      'All quotations and invoices are issued clearly in Ethiopian Birr (ETB). Customers can pay via Telebirr, CBE Birr, or local bank transfer and submit their payment reference or receipt screenshot in the portal for verified confirmation.',
  },
  {
    category: 'Service Areas',
    question: 'Which areas does Boldfix currently serve?',
    answer:
      'Boldfix primarily serves residential neighborhoods across Addis Ababa (including Bole, Lamberet, Kotebe, Old Airport, Sarbet, Kazanchis, CMC, Megenagna, Gerji, Piassa, and surrounding sub-cities) and is structured to expand to additional Ethiopian cities.',
  },
  {
    category: 'Trust & Quality',
    question: 'How does Boldfix manage quality and technician accountability?',
    answer:
      'Every request is documented with clear scope, assigned technician tracking, photo logs, and supervisor follow-up inside your Customer Portal—so you never have to re-explain your home to strangers.',
  },
];

export const DEFAULT_FAQS_AM = [
  {
    category: 'መጀመር',
    question: 'ቦልድፊክስን ለመጠቀም የአባልነት ፓኬጅ መመዝገብ አለብኝ?',
    answer:
      'አይኖርብዎትም። ለአንድ ጊዜ ነጠላ ጥገና ማዘዝ፣ ነጻ የቤት ግምገማ መጠየቅ ወይም መደበኛ እንክብካቤ ከፈለጉ የቤት እንክብካቤ ፓኬጅ መምረጥ ይችላሉ።',
  },
  {
    category: 'መጀመር',
    question: 'በነጻ የቤት ግምገማ ወቅት ምን ይደረጋል?',
    answer:
      'የቦልድፊክስ ባለሙያ ቤትዎን በአካል (ወይም በፎቶ እና ዝርዝር) በመመልከት የሚጠገኑ ነገሮችን ይመዘግባል፣ ጥያቄዎችዎን ይመልሳል፣ እና ያለምንም ግዴታ ግልጽ የኢትዮጵያ ብር (ETB) ግምት ያቀርብልዎታል።',
  },
  {
    category: 'የስራ ወሰን',
    question: 'ቦልድፊክስ በቀጥታ የሚሰራቸው እና ከአጋሮች ጋር የሚያቀናጃቸው ስራዎች የትኞቹ ናቸው?',
    answer:
      'መደበኛ የቧንቧ፣ የቤት ውስጥ ኤሌክትሪክ፣ የእንጨት ስራ፣ በሮችና መስኮቶች፣ የግድግዳ ጥገና፣ ቀለም፣ ቲቪ መስቀል፣ የቤት ዕቃ መገጣጠም እና የቅድመ ጥንቃቄ ፍተሻዎች በቦልድፊክስ ባለሙያዎች በቀጥታ ይሰራሉ። ከፍተኛ ኃይል ያላቸው ፓነሎች ወይም ትላልቅ የህንጻ ማሻሻያዎች ከተረጋገጡ ልዩ አጋሮች ጋር ይቀናጃሉ።',
  },
  {
    category: 'ዋጋ እና ክፍያ',
    question: 'በኢትዮጵያ ዋጋ እና ክፍያ እንዴት ይሰራል?',
    answer:
      'ሁሉም የዋጋ ግምቶች እና ደረሰኞች በኢትዮጵያ ብር (ETB) ይቀርባሉ። ደንበኞች በቴሌብር (Telebirr)፣ ሲቢኢ ብር (CBE Birr) ወይም በባንክ ዝውውር ከፍለው የክፍያ ማጣቀሻቸውን ወይም የደረሰኝ ፎቶ በፖርታል ማስገባት ይችላሉ።',
  },
  {
    category: 'የአገልግሎት ክልሎች',
    question: 'ቦልድፊክስ በአሁኑ ጊዜ የትኞቹን አካባቢዎች ያገለግላል?',
    answer:
      'ቦልድፊክስ በዋናነት በአዲስ አበባ መኖሪያ ሰፈሮች (ቦሌ፣ ላምበረት፣ ኮተቤ፣ ኦልድ ኤርፖርት፣ ሳርቤት፣ ካዛንቺስ፣ ሲኤምሲ፣ መገናኛ፣ ገርጂ፣ ፒያሳ እና ሌሎች ክፍለ ከተሞች) ያገለግላል፤ ወደ ሌሎች የኢትዮጵያ ከተሞችም ለመስፋፋት ተዘጋጅቷል።',
  },
  {
    category: 'ታማኝነት እና ጥራት',
    question: 'ቦልድፊክስ የጥራት እና የባለሙያ ተጠያቂነትን እንዴት ይቆጣጠራል?',
    answer:
      'እያንዳንዱ ጥያቄ በግልጽ የስራ ወሰን፣ በተመደበ ባለሙያ ክትትል፣ በፎቶ ማስረጃ እና በተቆጣጣሪ ክትትል በደንበኛ ፖርታልዎ ይመዘገባል።',
  },
];

