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
  smsProviderStatus: '',
  paymentInstructions: {
    telebirrLabel: 'Telebirr Merchant / Wallet',
    telebirrAccount: 'Shared on your official ETB quotation and invoice',
    cbeBirrLabel: 'CBE Birr',
    cbeBirrAccount: 'Shared on your official ETB quotation and invoice',
    bankTransferLabel: 'Commercial Bank / Local Bank Transfer',
    bankAccountDetails: 'Shared on your official ETB quotation and invoice',
    verificationNote:
      'Submit your payment reference or upload a receipt screenshot after transfer. Payments are marked Verified once our accounts team confirms receipt.',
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
    id: 'fluted-feature-wall-addis',
    titleEn: 'Fluted Timber Feature Wall Installation',
    titleAm: 'የእንጨት ፍሉትድ ፓነል ግድግዳ ገጠማ',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Carpentry & Woodwork',
    summaryEn:
      'Wall framing preparation followed by precision-fitted fluted timber panel finishing and edge trimming.',
    summaryAm:
      'የግድግዳ ፍሬም ዝግጅትና በልኬት የተገጠመ የእንጨት ፍሉትድ ፓነል ማጠናቀቂያ ስራ።',
    beforeImageUrl: '/src/assets/images/fluted_wall_framing_1797489589938.jpg',
    afterImageUrl: '/src/assets/images/fluted_wall_finished_1797489593513.jpg',
    completionDate: '',
  },
  {
    id: 'office-wall-repaint-addis',
    titleEn: 'Office Wall Putty & Interior Repainting',
    titleAm: 'የቢሮ ግድግዳ ፑቲ እና የውስጥ ቀለም እድሳት',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Painting & Finishing',
    summaryEn:
      'Full putty skimming and sanding preparation followed by smooth interior wall repainting by our finishing crew.',
    summaryAm:
      'ሙሉ የፑቲ ዝግጅትና ማለስለስ ተከትሎ በቡድናችን የተሰራ ለስላሳ የውስጥ ቀለም እድሳት።',
    beforeImageUrl: '/src/assets/images/office_wall_putty_1797489563603.jpg',
    afterImageUrl: '/src/assets/images/office_painting_team_1797489565317.jpg',
    completionDate: '',
  },
  {
    id: 'commercial-painting-addis',
    titleEn: 'Commercial Office Wall Preparation & Finish',
    titleAm: 'የድርጅት ቢሮ ግድግዳ ዝግጅት እና ቀለም ማጠናቀቂያ',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    serviceCategory: 'Commercial & Office Maintenance',
    summaryEn:
      'Surface patching and skim-coat preparation completed before clean interior repainting for an institutional workspace.',
    summaryAm:
      'ለተቋም ቢሮ የተሰራ የግድግዳ ማስተካከያ፣ ፑቲ ዝግጅት እና ንጹህ የውስጥ ቀለም ማጠናቀቂያ።',
    beforeImageUrl: '/src/assets/images/wall_putty_skimming_1797490303670.jpg',
    afterImageUrl: '/src/assets/images/mercy_corps_paint_1797489564737.jpg',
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
    additionalDiscountNote: 'Custom member rate on extra visits',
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
      'Exact ETB package pricing is confirmed in your custom quotation.',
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
    additionalDiscountNote: 'Preferred member rate on larger projects',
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
      'Exact ETB package pricing is confirmed in your custom quotation.',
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
    additionalDiscountNote: 'Preferred member rate on improvements',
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
      'Exact ETB package pricing is confirmed in your custom quotation.',
    ],
    recommendedForSize: 'villa_compound',
  },
];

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

export interface DefaultReviewItem {
  id: number;
  customerName: string;
  neighborhood: string;
  city: string;
  rating: number;
  content: string;
  serviceCategory: string;
  photoUrl: string;
  isVerified: boolean;
  published: boolean;
  createdAt: string;
}

export const DEFAULT_REVIEWS: DefaultReviewItem[] = [
  {
    id: 1,
    customerName: 'Mezmure Bekele',
    neighborhood: 'Ayat 49',
    city: 'Addis Ababa',
    rating: 5,
    content:
      'Excellent service! I am very satisfied with the door lock solution provided. The team was professional, friendly, and knowledgeable. They delivered a quick and reliable service, paid attention to every detail, and ensured the lock was working perfectly. Their workmanship and customer service were outstanding. Highly recommended for anyone looking for quality door lock installation and repair.',
    serviceCategory: 'Doors & Windows',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-11-26T09:00:00.000Z',
  },
  {
    id: 2,
    customerName: 'Surafel Moges',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content:
      'Boldfix Handyman Services truly exceeded my expectations! Their service was exceptional, and I was thoroughly impressed with the professionalism and skill demonstrated. Highly recommend them for any home repair needs. 🛠️😊👍💯',
    serviceCategory: 'TV Mounting & Electrical',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-09-17T09:00:00.000Z',
  },
  {
    id: 3,
    customerName: 'Metasebiya Tadesse',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content:
      'Boldfix handyman services carried out the replacement of doors and cabinet key work efficiently and delivered the service as required, meeting our expectations to a high standard. We truly appreciate their commitment and the quality of their service.',
    serviceCategory: 'Doors, Locks & Carpentry',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-02-26T08:00:00.000Z',
  },
  {
    id: 4,
    customerName: 'Yonathan Hintsa',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content:
      "Excellent service! It's great to find a versatile technician who can fix different appliances in one visit. Saved me so much time—keep up the great work!!",
    serviceCategory: 'Appliance & General Repairs',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-04-23T09:00:00.000Z',
  },
  {
    id: 5,
    customerName: 'Sudays Ahmed',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 4,
    content:
      'Great customer service, punctual, and quality work. I received painting services for my office and satisfied. Highly recommended!',
    serviceCategory: 'Office Painting',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-02-05T09:00:00.000Z',
  },
  {
    id: 6,
    customerName: 'Ben Lemma',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content: 'punctual and friendly. Recommend 100%',
    serviceCategory: 'General Home Maintenance',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-06-11T09:00:00.000Z',
  },
  {
    id: 7,
    customerName: 'Yordanos Mirache',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content:
      'Bolfix was so fast and goo a d fare . this was what I always wanted thank u so much. Keep it up 👍 👍 👍',
    serviceCategory: 'General Home Maintenance',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-02-26T09:00:00.000Z',
  },
  {
    id: 8,
    customerName: 'Shewaye Lulu',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content: 'I appreciate your all in one kind of service provision. KEEP IT UP',
    serviceCategory: 'General Home Maintenance',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-07-30T09:00:00.000Z',
  },
  {
    id: 9,
    customerName: 'Adane Letta',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content: 'Keep going the good work.',
    serviceCategory: 'Plumbing',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-08-06T09:00:00.000Z',
  },
  {
    id: 10,
    customerName: 'bamlak si',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content:
      'They are fast and quick and they have quality work, but they need to work a little bit on their reception.And workers , communication , sometimes that have a problem',
    serviceCategory: 'General Handyman Service',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-12-20T09:00:00.000Z',
  },
  {
    id: 11,
    customerName: 'mahlet alemu',
    neighborhood: 'Addis Ababa',
    city: 'Addis Ababa',
    rating: 5,
    content: '',
    serviceCategory: 'Smart Lock Installation',
    photoUrl: '',
    isVerified: true,
    published: true,
    createdAt: '2026-07-30T08:00:00.000Z',
  },
];

