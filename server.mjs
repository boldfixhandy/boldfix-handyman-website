var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server.ts
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// src/data/defaultSiteConfig.ts
var DEFAULT_BUSINESS_CONFIG = {
  companyName: "Boldfix Handyman Services",
  tagline: "One Call. The Bold Fix. \u2014 One trusted partner for everything your home needs.",
  defaultCity: "Addis Ababa",
  phoneDisplay: "+251 94 471 5995",
  whatsappNumber: "+251944715995",
  whatsappDefaultMessage: "Hello Boldfix Handyman Services, I would like to discuss a home maintenance request in Addis Ababa.",
  email: "boldfixhandy@gmail.com",
  officeAddress: "Wesen Road, Lamberet, Addis Ababa 1000, Ethiopia (2RFF+VF)",
  workingHours: "Mon \u2013 Sat \xB7 8:30 AM \u2013 5:30 PM EAT (Africa/Addis_Ababa)",
  googleBusinessProfileUrl: "https://www.google.com/maps/place/Boldfix+Handyman+Services/@9.024739,38.8236771,17z/data=!3m1!4b1!4m6!3m5!1s0xa7a76abfe4376241:0xee24ad5d0f41e3f8!8m2!3d9.024739!4d38.8236771",
  smsProviderStatus: "",
  paymentInstructions: {
    telebirrLabel: "Telebirr Merchant / Wallet",
    telebirrAccount: "Shared on your official ETB quotation and invoice",
    cbeBirrLabel: "CBE Birr",
    cbeBirrAccount: "Shared on your official ETB quotation and invoice",
    bankTransferLabel: "Commercial Bank / Local Bank Transfer",
    bankAccountDetails: "Shared on your official ETB quotation and invoice",
    verificationNote: "Submit your payment reference or upload a receipt screenshot after transfer. Payments are marked Verified once our accounts team confirms receipt."
  }
};
var DEFAULT_SERVICE_AREAS = [
  {
    city: "Addis Ababa",
    region: "Addis Ababa City Administration",
    status: "active",
    neighborhoods: [
      { name: "Bole", subCity: "Bole", status: "active" },
      { name: "Lamberet", subCity: "Yeka", status: "active" },
      { name: "Kotebe", subCity: "Yeka", status: "active" },
      { name: "Old Airport", subCity: "Nifas Silk-Lafto", status: "active" },
      { name: "Sarbet", subCity: "Nifas Silk-Lafto", status: "active" },
      { name: "Kazanchis", subCity: "Kirkos", status: "active" },
      { name: "Bisrate Gabriel", subCity: "Nifas Silk-Lafto", status: "active" },
      { name: "CMC", subCity: "Yeka / Lemi Kura", status: "active" },
      { name: "Megenagna", subCity: "Yeka", status: "active" },
      { name: "Gerji", subCity: "Bole", status: "active" },
      { name: "Piassa", subCity: "Arada", status: "active" },
      { name: "Lideta", subCity: "Lideta", status: "active" },
      { name: "Summit", subCity: "Lemi Kura", status: "limited" },
      { name: "Ayat", subCity: "Lemi Kura", status: "limited" },
      { name: "Lebu", subCity: "Nifas Silk-Lafto", status: "limited" }
    ]
  },
  {
    city: "Bishoftu",
    region: "Oromia (Planned Expansion)",
    status: "planned",
    neighborhoods: [{ name: "Central Bishoftu", subCity: "City Center", status: "planned" }]
  },
  {
    city: "Adama",
    region: "Oromia (Planned Expansion)",
    status: "planned",
    neighborhoods: [{ name: "Central Adama", subCity: "City Center", status: "planned" }]
  },
  {
    city: "Hawassa",
    region: "Sidama (Planned Expansion)",
    status: "planned",
    neighborhoods: [{ name: "Tabor & Lakeside", subCity: "City Center", status: "planned" }]
  },
  {
    city: "Bahir Dar",
    region: "Amhara (Planned Expansion)",
    status: "planned",
    neighborhoods: [{ name: "City Center", subCity: "Lake Tana Area", status: "planned" }]
  }
];
var DEFAULT_PROJECT_SHOWCASES = [
  {
    id: "wall-art-mounting-addis",
    titleEn: "Precision Living Room Wall Mounting",
    titleAm: "\u12E8\u1233\u120E\u1295 \u130D\u12F5\u130D\u12F3 \u1235\u12D5\u120D \u1260\u121A\u12DB\u1295 \u1218\u1235\u1240\u120D",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    serviceCategory: "TV Mounting & Shelving",
    summaryEn: "Measured masonry anchoring and spirit-level alignment for living room wall artwork above seating with zero plaster mess.",
    summaryAm: "\u1260\u120D\u12AC\u1275 \u12A5\u1293 \u1260\u12CD\u1203 \u120D\u12AD (level) \u12E8\u1233\u120E\u1295 \u130D\u12F5\u130D\u12F3 \u1235\u12D5\u120D \u1260\u1236\u134B \u1260\u120B\u12ED \u1260\u1295\u133D\u1205\u1293 \u12A5\u1293 \u1260\u1325\u1295\u12AB\u122C \u1270\u1230\u1245\u120F\u120D\u1362",
    beforeImageUrl: "/assets/aistudio/photo_17_2026-12-17_00-05-25_1f35fa4e.jpg",
    afterImageUrl: "/assets/aistudio/photo_16_2026-12-17_00-05-25_16e95dcd.jpg",
    completionDate: ""
  },
  {
    id: "door-latch-cleanup-addis",
    titleEn: "Door Lock Machining & Clean Handover",
    titleAm: "\u12E8\u1260\u122D \u1241\u120D\u134D \u121B\u1235\u1270\u12AB\u12A8\u12EB \u12A5\u1293 \u12E8\u1295\u133D\u1205\u1293 \u122D\u12AD\u12AD\u1265",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    serviceCategory: "Doors & Windows",
    summaryEn: "Precision latch plate mortising on a hardwood entry door followed by complete floor sweep and site cleanup.",
    summaryAm: "\u1260\u12A5\u1295\u1328\u1275 \u1260\u122D \u120B\u12ED \u1275\u12AD\u12AD\u1208\u129B \u12E8\u1241\u120D\u134D \u1218\u1240\u1218\u132B \u1235\u122B \u1270\u1230\u122D\u1276 \u12A0\u12AB\u1263\u1262\u12CD \u1219\u1209 \u1260\u1219\u1209 \u1338\u12F5\u1276 \u1270\u1228\u12AD\u1267\u120D\u1362",
    beforeImageUrl: "/assets/aistudio/photo_17_2026-12-17_00-04-15_0033fd1c.jpg",
    afterImageUrl: "/assets/aistudio/photo_16_2026-12-17_00-04-15_bcebe58a.jpg",
    completionDate: ""
  },
  {
    id: "fluted-feature-wall-addis",
    titleEn: "Fluted Timber Feature Wall Installation",
    titleAm: "\u12E8\u12A5\u1295\u1328\u1275 \u134D\u1209\u1275\u12F5 \u1353\u1290\u120D \u130D\u12F5\u130D\u12F3 \u1308\u1320\u121B",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    serviceCategory: "Carpentry & Woodwork",
    summaryEn: "Wall framing preparation followed by precision-fitted fluted timber panel finishing and edge trimming.",
    summaryAm: "\u12E8\u130D\u12F5\u130D\u12F3 \u134D\u122C\u121D \u12DD\u130D\u1305\u1275\u1293 \u1260\u120D\u12AC\u1275 \u12E8\u1270\u1308\u1320\u1218 \u12E8\u12A5\u1295\u1328\u1275 \u134D\u1209\u1275\u12F5 \u1353\u1290\u120D \u121B\u1320\u1293\u1240\u1242\u12EB \u1235\u122B\u1362",
    beforeImageUrl: "/src/assets/images/fluted_wall_framing_1797489589938.jpg",
    afterImageUrl: "/src/assets/images/fluted_wall_finished_1797489593513.jpg",
    completionDate: ""
  },
  {
    id: "office-wall-repaint-addis",
    titleEn: "Office Wall Putty & Interior Repainting",
    titleAm: "\u12E8\u1262\u122E \u130D\u12F5\u130D\u12F3 \u1351\u1272 \u12A5\u1293 \u12E8\u12CD\u1235\u1325 \u1240\u1208\u121D \u12A5\u12F5\u1233\u1275",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    serviceCategory: "Painting & Finishing",
    summaryEn: "Full putty skimming and sanding preparation followed by smooth interior wall repainting by our finishing crew.",
    summaryAm: "\u1219\u1209 \u12E8\u1351\u1272 \u12DD\u130D\u1305\u1275\u1293 \u121B\u1208\u1235\u1208\u1235 \u1270\u12A8\u1275\u120E \u1260\u1261\u12F5\u1293\u127D\u1295 \u12E8\u1270\u1230\u122B \u1208\u1235\u120B\u1233 \u12E8\u12CD\u1235\u1325 \u1240\u1208\u121D \u12A5\u12F5\u1233\u1275\u1362",
    beforeImageUrl: "/src/assets/images/office_wall_putty_1797489563603.jpg",
    afterImageUrl: "/src/assets/images/office_painting_team_1797489565317.jpg",
    completionDate: ""
  },
  {
    id: "commercial-painting-addis",
    titleEn: "Commercial Office Wall Preparation & Finish",
    titleAm: "\u12E8\u12F5\u122D\u1305\u1275 \u1262\u122E \u130D\u12F5\u130D\u12F3 \u12DD\u130D\u1305\u1275 \u12A5\u1293 \u1240\u1208\u121D \u121B\u1320\u1293\u1240\u1242\u12EB",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    serviceCategory: "Commercial & Office Maintenance",
    summaryEn: "Surface patching and skim-coat preparation completed before clean interior repainting for an institutional workspace.",
    summaryAm: "\u1208\u1270\u124B\u121D \u1262\u122E \u12E8\u1270\u1230\u122B \u12E8\u130D\u12F5\u130D\u12F3 \u121B\u1235\u1270\u12AB\u12A8\u12EB\u1363 \u1351\u1272 \u12DD\u130D\u1305\u1275 \u12A5\u1293 \u1295\u1339\u1205 \u12E8\u12CD\u1235\u1325 \u1240\u1208\u121D \u121B\u1320\u1293\u1240\u1242\u12EB\u1362",
    beforeImageUrl: "/src/assets/images/wall_putty_skimming_1797490303670.jpg",
    afterImageUrl: "/src/assets/images/mercy_corps_paint_1797489564737.jpg",
    completionDate: ""
  }
];
var DEFAULT_MEMBERSHIP_PLANS = [
  {
    id: "essential-home-care",
    name: "Essential Home Care",
    audience: "Apartments, condos & smaller residences",
    summary: "Designed for households that want dependable scheduled upkeep and a single point of contact without guessing who to call.",
    visitsPerYear: 4,
    visitDurationHours: 2,
    priceEtb: null,
    billingCycle: "Annual",
    schedulingPriority: "Standard scheduled window",
    inspectionIncluded: true,
    supportChannel: "Customer Portal & WhatsApp support",
    additionalDiscountNote: "Custom member rate on extra visits",
    includedLabor: [
      "4 scheduled maintenance visits per 12-month period",
      "Labor covered for general repairs, fixtures, doors, and mounting",
      "Digital task backlog & home maintenance history in your portal",
      "Pre-quoted parts sourcing with customer approval before purchase"
    ],
    serviceCategories: [
      "Plumbing fixtures",
      "Electrical switches & lighting",
      "Doors & windows",
      "TV mounting & shelving",
      "General home maintenance"
    ],
    termsAndExclusions: [
      "Major structural renovations and municipal-permitted work require separate specialist quotes.",
      "Replacement hardware and specialty materials are quoted transparently in ETB prior to purchase.",
      "Exact ETB package pricing is confirmed in your custom quotation."
    ],
    recommendedForSize: "apartment"
  },
  {
    id: "complete-home-care",
    name: "Complete Home Care",
    audience: "Family homes & multi-bedroom residences",
    summary: "Our balanced ongoing care plan for active Addis Ababa households that want regular visits, preventive checklists, and priority scheduling.",
    visitsPerYear: 12,
    visitDurationHours: 3,
    priceEtb: null,
    billingCycle: "Annual",
    schedulingPriority: "Priority scheduling window",
    inspectionIncluded: true,
    supportChannel: "Dedicated coordinator + Portal & WhatsApp",
    additionalDiscountNote: "Preferred member rate on larger projects",
    includedLabor: [
      "12 scheduled maintenance visits per year (monthly cadence)",
      "Annual pre-Kiremt preventive home walkthrough & seal check",
      "Consistent technician familiarity with your home layout & fixtures",
      "Priority quotation turnaround for specialist partner trades"
    ],
    serviceCategories: [
      "All core handyman & carpentry categories",
      "Kitchen & bathroom upkeep",
      "Painting touch-ups & wall repairs",
      "Smart home device mounting",
      "Preventive seasonal checks"
    ],
    termsAndExclusions: [
      "Unused visits and rollover windows follow the active Boldfix membership terms.",
      "Heavy construction, major roof replacement, and full rewiring are scoped separately.",
      "Exact ETB package pricing is confirmed in your custom quotation."
    ],
    recommendedForSize: "medium_home"
  },
  {
    id: "premium-home-care",
    name: "Premium Home Care",
    audience: "Large villas, compounds & diaspora-managed estates",
    summary: "Comprehensive property stewardship with frequent visits, proactive compound checks, and coordinated project oversight.",
    visitsPerYear: 24,
    visitDurationHours: 4,
    priceEtb: null,
    billingCycle: "Annual",
    schedulingPriority: "Priority same-week scheduling",
    inspectionIncluded: true,
    supportChannel: "Dedicated coordinator, photo reports & WhatsApp updates",
    additionalDiscountNote: "Preferred member rate on improvements",
    includedLabor: [
      "24 scheduled maintenance visits per year (bi-weekly cadence)",
      "Bi-annual preventive plumbing, tank, roof drain & hardware audit",
      "Photo-documented progress updates ideal for remote or busy owners",
      "Coordinated supervision for specialist electrical, painting & carpentry partners"
    ],
    serviceCategories: [
      "All 14 Boldfix residential & compound categories",
      "Preventive maintenance audits",
      "Property improvement coordination",
      "Multi-property support options"
    ],
    termsAndExclusions: [
      "Covers residential maintenance labor within included visit hours.",
      "Third-party specialist permits or architectural materials are quoted transparently in ETB.",
      "Exact ETB package pricing is confirmed in your custom quotation."
    ],
    recommendedForSize: "villa_compound"
  }
];
var DEFAULT_FAQS = [
  {
    category: "Getting Started",
    question: "Do I have to sign up for a membership to use Boldfix?",
    answer: "No. You can book a one-time individual service, request a free home assessment, or choose an ongoing Home Care plan if regular visits suit your household better."
  },
  {
    category: "Getting Started",
    question: "What happens during a Free Home Assessment?",
    answer: "A Boldfix specialist walks through your home (or reviews your list remotely with photos) to document repairs, answer questions, and give you a transparent Ethiopian Birr quotation or package recommendation with zero obligation."
  },
  {
    category: "Service Scope",
    question: "Which tasks do Boldfix technicians handle directly vs with specialist partners?",
    answer: "General plumbing fixtures, indoor electrical fixtures, carpentry, doors, windows, drywall/plaster repairs, painting touch-ups, TV mounting, furniture assembly, and preventive checks are handled directly by Boldfix. Specialized high-voltage panels, major structural renovations, or municipal utility tie-ins are coordinated through vetted licensed partners."
  },
  {
    category: "Pricing & Payments",
    question: "How does pricing and payment work in Ethiopia?",
    answer: "All quotations and invoices are issued clearly in Ethiopian Birr (ETB). Customers can pay via Telebirr, CBE Birr, or local bank transfer and submit their payment reference or receipt screenshot in the portal for verified confirmation."
  },
  {
    category: "Service Areas",
    question: "Which areas does Boldfix currently serve?",
    answer: "Boldfix primarily serves residential neighborhoods across Addis Ababa (including Bole, Lamberet, Kotebe, Old Airport, Sarbet, Kazanchis, CMC, Megenagna, Gerji, Piassa, and surrounding sub-cities) and is structured to expand to additional Ethiopian cities."
  },
  {
    category: "Trust & Quality",
    question: "How does Boldfix manage quality and technician accountability?",
    answer: "Every request is documented with clear scope, assigned technician tracking, photo logs, and supervisor follow-up inside your Customer Portal\u2014so you never have to re-explain your home to strangers."
  }
];
var DEFAULT_REVIEWS = [
  {
    id: 1,
    customerName: "Mezmure Bekele",
    neighborhood: "Ayat 49",
    city: "Addis Ababa",
    rating: 5,
    content: "Excellent service! I am very satisfied with the door lock solution provided. The team was professional, friendly, and knowledgeable. They delivered a quick and reliable service, paid attention to every detail, and ensured the lock was working perfectly. Their workmanship and customer service were outstanding. Highly recommended for anyone looking for quality door lock installation and repair.",
    serviceCategory: "Doors & Windows",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-11-26T09:00:00.000Z"
  },
  {
    id: 2,
    customerName: "Surafel Moges",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "Boldfix Handyman Services truly exceeded my expectations! Their service was exceptional, and I was thoroughly impressed with the professionalism and skill demonstrated. Highly recommend them for any home repair needs. \u{1F6E0}\uFE0F\u{1F60A}\u{1F44D}\u{1F4AF}",
    serviceCategory: "TV Mounting & Electrical",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-09-17T09:00:00.000Z"
  },
  {
    id: 3,
    customerName: "Metasebiya Tadesse",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "Boldfix handyman services carried out the replacement of doors and cabinet key work efficiently and delivered the service as required, meeting our expectations to a high standard. We truly appreciate their commitment and the quality of their service.",
    serviceCategory: "Doors, Locks & Carpentry",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-02-26T08:00:00.000Z"
  },
  {
    id: 4,
    customerName: "Yonathan Hintsa",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "Excellent service! It's great to find a versatile technician who can fix different appliances in one visit. Saved me so much time\u2014keep up the great work!!",
    serviceCategory: "Appliance & General Repairs",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-04-23T09:00:00.000Z"
  },
  {
    id: 5,
    customerName: "Sudays Ahmed",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 4,
    content: "Great customer service, punctual, and quality work. I received painting services for my office and satisfied. Highly recommended!",
    serviceCategory: "Office Painting",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-02-05T09:00:00.000Z"
  },
  {
    id: 6,
    customerName: "Ben Lemma",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "punctual and friendly. Recommend 100%",
    serviceCategory: "General Home Maintenance",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-06-11T09:00:00.000Z"
  },
  {
    id: 7,
    customerName: "Yordanos Mirache",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "Bolfix was so fast and goo a d fare . this was what I always wanted thank u so much. Keep it up \u{1F44D} \u{1F44D} \u{1F44D}",
    serviceCategory: "General Home Maintenance",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-02-26T09:00:00.000Z"
  },
  {
    id: 8,
    customerName: "Shewaye Lulu",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "I appreciate your all in one kind of service provision. KEEP IT UP",
    serviceCategory: "General Home Maintenance",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-07-30T09:00:00.000Z"
  },
  {
    id: 9,
    customerName: "Adane Letta",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "Keep going the good work.",
    serviceCategory: "Plumbing",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-08-06T09:00:00.000Z"
  },
  {
    id: 10,
    customerName: "bamlak si",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "They are fast and quick and they have quality work, but they need to work a little bit on their reception.And workers , communication , sometimes that have a problem",
    serviceCategory: "General Handyman Service",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-12-20T09:00:00.000Z"
  },
  {
    id: 11,
    customerName: "mahlet alemu",
    neighborhood: "Addis Ababa",
    city: "Addis Ababa",
    rating: 5,
    content: "",
    serviceCategory: "Smart Lock Installation",
    photoUrl: "",
    isVerified: true,
    published: true,
    createdAt: "2026-07-30T08:00:00.000Z"
  }
];

// src/data/trustedClients.ts
var TRUSTED_CLIENTS = [
  {
    id: "habitat-ethiopia",
    name: "Habitat for Humanity Ethiopia",
    shortLabel: "Habitat Ethiopia",
    sector: "International Housing NGO",
    logoPath: "/assets/clients/habitat-ethiopia.jpg",
    webpPath: "/assets/clients/habitat-ethiopia.webp",
    width: 260,
    height: 90,
    invert: true,
    imgClassName: "max-h-12"
  },
  {
    id: "irc",
    name: "International Rescue Committee (IRC)",
    shortLabel: "IRC",
    sector: "Humanitarian & Relief NGO",
    logoPath: "/assets/clients/irc.png",
    webpPath: "/assets/clients/irc.webp",
    width: 500,
    height: 668,
    imgClassName: "max-h-14"
  },
  {
    id: "visionfund",
    name: "VisionFund Micro Finance",
    shortLabel: "VisionFund Micro Finance",
    sector: "Microfinance Institution",
    logoPath: "/assets/clients/visionfund.webp",
    width: 640,
    height: 160,
    imgClassName: "max-h-11"
  },
  {
    id: "mercy-corps",
    name: "Mercy Corps",
    shortLabel: "Mercy Corps",
    sector: "International Development NGO",
    logoPath: "/assets/clients/mercy-corps.jpg",
    webpPath: "/assets/clients/mercy-corps.webp",
    width: 768,
    height: 271,
    imgClassName: "max-h-11"
  },
  {
    id: "ayuda-en-accion",
    name: "Ayuda en Acci\xF3n",
    shortLabel: "Ayuda en Acci\xF3n",
    sector: "International Development NGO",
    logoPath: "/assets/clients/ayuda-en-accion.png",
    width: 500,
    height: 132,
    imgClassName: "max-h-11"
  },
  {
    id: "vita",
    name: "Vita",
    shortLabel: "Vita",
    sector: "Community & Climate NGO",
    logoPath: "/assets/clients/vita.jpg",
    webpPath: "/assets/clients/vita.webp",
    width: 200,
    height: 120,
    imgClassName: "max-h-12"
  },
  {
    id: "dr-feysel-clinic",
    name: "Dr. Feysel Dermatology Specialized Clinic",
    shortLabel: "Dr. Feysel Dermatology Specialized Clinic",
    sector: "Specialized Medical Clinic",
    logoPath: "/assets/clients/dr-feysel-clinic.png",
    webpPath: "/assets/clients/dr-feysel-clinic.webp",
    width: 400,
    height: 400,
    showCaptionBelow: true,
    imgClassName: "max-h-11"
  }
];

// src/data/servicesCatalog.ts
var SERVICE_CATEGORIES = [
  {
    id: 1,
    slug: "plumbing",
    title: "Plumbing",
    amharicTitle: "\u12E8\u12CD\u1203 \u1267\u1295\u1267 \u1325\u1308\u1293",
    shortDescription: "Tap and mixer replacements, leak diagnostics, toilet cistern repairs, drain clearing, and pressure valve upkeep.",
    fullDescription: "Reliable residential plumbing maintenance for Addis Ababa apartments and villas. From dripping kitchen mixers and running toilet flush valves to water tank float switches and sink trap seals, Boldfix handles everyday plumbing upkeep cleanly.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/boldfix_shower_cabin_enhanced_1797455525144.jpg",
    examples: [
      "Kitchen and bathroom faucet replacement",
      "Toilet flush mechanism & fill valve repair",
      "Under-sink trap leak sealing",
      "Showerhead and hose installation",
      "Roof tank float valve adjustment"
    ],
    whatsIncluded: [
      "Inspection of visible supply lines, shut-off valves, and drainage joints",
      "Clean installation or adjustment with protective floor mats",
      "Pressure and leak check before completion",
      "Coordination of specialist plumbing contractors for concealed main-line or structural pipework"
    ],
    typicalProblems: [
      "Constant dripping from kitchen or basin mixers wasting stored tank water",
      "Weak water pressure or stuck float valves on rooftop water tanks",
      "Slow bathroom floor drains or odors from worn sink traps",
      "Running toilet tanks increasing monthly water bills"
    ],
    processSteps: [
      { title: "Share the issue", detail: "Select Plumbing in our booking form and upload a quick photo of the fixture or leak." },
      { title: "Scope & transparent quote", detail: "We confirm whether it fits a standard visit or requires replacement parts with a clear ETB quote." },
      { title: "Clean repair & check", detail: "Your technician arrives with organized tools, completes the work, and verifies zero leaks." }
    ],
    relatedSlugs: ["kitchen-bathroom", "preventive-maintenance", "general-maintenance"],
    faqs: [
      {
        question: "Do you handle major underground pipe replacements or municipal sewer tie-ins?",
        answer: "Routine fixture repairs, valves, traps, and visible lines are performed directly by Boldfix. Major concealed structural plumbing or municipal tie-ins are coordinated through vetted licensed plumbing partners."
      },
      {
        question: "Can Boldfix source replacement mixers or valves in Addis Ababa?",
        answer: "Yes. You can provide your preferred hardware, or we can confirm part options and ETB pricing with you before purchase."
      }
    ]
  },
  {
    id: 2,
    slug: "electrical",
    title: "Electrical",
    amharicTitle: "\u12E8\u12A4\u120C\u12AD\u1275\u122A\u12AD \u1235\u122B",
    shortDescription: "Light fixtures, wall switches, socket replacements, ceiling fans, surge protection checks, and inverter backup outlets.",
    fullDescription: "Safe, tidy residential electrical upkeep tailored to Ethiopian home wiring standards. We replace worn sockets, hang pendant and chandelier lighting, install voltage protectors, and troubleshoot tripped room breakers.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix (high-voltage panels via licensed partners)",
    imageUrl: "/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg",
    examples: [
      "Pendant, chandelier, and wall sconce installation",
      "Wall switch and grounded socket replacement",
      "Voltage guard & appliance surge protector mounting",
      "Ceiling and exhaust fan installation",
      "Breaker label organization and outlet testing"
    ],
    whatsIncluded: [
      "Circuit isolation and polarity/voltage check before work begins",
      "Secure fixture mounting with rated anchors and neat wiring terminations",
      "Operational load test upon completion",
      "Referral & coordination with licensed electrical engineers for three-phase distribution upgrades or main utility meters"
    ],
    typicalProblems: [
      "Loose wall sockets sparking when plugging in kitchen appliances or kettles",
      "Flickering LED fixtures or switches that feel warm to the touch",
      "New imported lighting fixtures waiting unmounted after moving in",
      "Need for dedicated voltage protection on refrigerators and washing machines"
    ],
    processSteps: [
      { title: "Describe fixtures & rooms", detail: "Tell us how many outlets, switches, or lights need attention." },
      { title: "Safety & compatibility review", detail: "We verify fixture weight, ceiling box type, and electrical safety scope." },
      { title: "Precision installation", detail: "Your technician completes wiring, mounts fixtures level, and tests every circuit." }
    ],
    relatedSlugs: ["smart-home", "tv-mounting-shelving", "preventive-maintenance"],
    faqs: [
      {
        question: "Does Boldfix handle full house rewiring or Ethiopian Electric Utility meter applications?",
        answer: "Day-to-day fixture swaps, switches, sockets, and indoor circuit troubleshooting are done directly. Full rewiring, three-phase main panels, and utility meter work are coordinated with licensed specialist partners."
      }
    ]
  },
  {
    id: 3,
    slug: "painting-finishing",
    title: "Painting & Finishing",
    amharicTitle: "\u1240\u1208\u121D \u12A5\u1293 \u12E8\u121B\u1320\u1293\u1240\u1242\u12EB \u1235\u122B",
    shortDescription: "Interior room repainting, damp-spot touch-ups, trim varnishing, sealant renewal, and post-move wall refreshes.",
    fullDescription: "Crisp, clean interior painting and surface finishing that respects your furniture and floors. Whether refreshing a living room, touching up scuff marks after a move, or re-varnishing timber trim, we deliver even coats with clean edges.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/office_painting_team_1797489565317.jpg",
    examples: [
      "Single room or accent wall repainting",
      "Move-in and end-of-tenancy paint touch-ups",
      "Interior door frame and skirting varnish",
      "Bath and kitchen silicone caulk renewal",
      "Stain-blocking primer after roof or pipe dampness"
    ],
    whatsIncluded: [
      "Drop-cloth protection for floors, rugs, and furniture",
      "Surface sanding, crack filling, and primer preparation",
      "Low-odor interior finish application and clean tape lines"
    ],
    typicalProblems: [
      "Scuffed hallways and stairwells in busy family homes",
      "Peeling paint near windows after the Kiremt rainy season",
      "Discolored silicone around kitchen sinks and shower enclosures"
    ],
    processSteps: [
      { title: "Room & surface walkthrough", detail: "Share room count or wall dimensions during booking or assessment." },
      { title: "Color & material confirmation", detail: "Confirm paint finish and transparent ETB labor/material quotation." },
      { title: "Protected execution", detail: "Clean masking, patching, painting, and spotless cleanup." }
    ],
    relatedSlugs: ["wall-repairs-drywall", "doors-windows", "property-improvement"],
    faqs: [
      {
        question: "Can you match existing wall paint colors?",
        answer: "We inspect your existing sheen and tint during assessment and advise whether a spot touch-up or full wall coat will blend invisibly."
      }
    ]
  },
  {
    id: 4,
    slug: "carpentry-woodwork",
    title: "Carpentry & Woodwork",
    amharicTitle: "\u12E8\u12A5\u1295\u1328\u1275 \u1235\u122B",
    shortDescription: "Custom shelving, cabinet hinge and drawer repairs, wooden trim, wardrobe adjustments, and solid-wood restoration.",
    fullDescription: "Thoughtful residential carpentry crafted for the Ethiopian home\u2014fixing sticking wardrobe tracks, reinforcing kitchen cabinet carcasses, fitting custom wooden shelving, and restoring solid timber pieces.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg",
    examples: [
      "Kitchen cabinet soft-close hinge upgrades",
      "Built-in closet rod and shelf additions",
      "Drawer runner alignment and replacement",
      "Baseboard and timber threshold fitting",
      "Custom solid-wood storage benches"
    ],
    whatsIncluded: [
      "Accurate laser and spirit-level measurement",
      "Clean wood cutting with dust management",
      "Hardware calibration so doors and drawers glide smoothly"
    ],
    typicalProblems: [
      "Sagging kitchen cabinet doors that no longer latch",
      "Wardrobe sliding doors jumping off aluminum tracks",
      "Underutilized alcoves needing sturdy custom timber shelving"
    ],
    processSteps: [
      { title: "Capture measurements or photos", detail: "Send us photos of the woodwork or measurements." },
      { title: "Hardware & timber plan", detail: "We outline repair vs custom fabrication options in ETB." },
      { title: "Crafted fitting", detail: "On-site carpentry finished cleanly and tested." }
    ],
    relatedSlugs: ["furniture-assembly", "doors-windows", "kitchen-bathroom"],
    faqs: [
      {
        question: "Do you fabricate entire kitchen cabinetry sets from scratch?",
        answer: "Boldfix handles cabinet repairs, hardware upgrades, shelving, and custom storage additions directly. Full-room architectural cabinetry builds can be coordinated with our specialist workshop partners."
      }
    ]
  },
  {
    id: 5,
    slug: "furniture-assembly",
    title: "Furniture Assembly & Repairs",
    amharicTitle: "\u12E8\u1264\u1275 \u12D5\u1243 \u1218\u1308\u1323\u1320\u121D \u12A5\u1293 \u1325\u1308\u1293",
    shortDescription: "Flat-pack wardrobes, beds, office desks, dining chairs, wobbly joint reinforcement, and safe wall anchoring.",
    fullDescription: "Save hours of frustration with flat-pack boxes and specialized hardware. Boldfix assembles imported and locally purchased furniture square and level, anchors tall bookcases for child safety, and tightens loose dining chairs and bed frames.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/assets/aistudio/photo_17_2026-12-17_00-05-25_1f35fa4e.jpg",
    examples: [
      "Wardrobe, dresser, and bed frame assembly",
      "Home office desk and ergonomic chair setup",
      "Anti-tip wall anchoring for kids\u2019 rooms",
      "Wobbly dining chair and table leg reinforcement",
      "Sofa frame & recliner mechanism tightening"
    ],
    whatsIncluded: [
      "Full hardware inventory check before assembly",
      "Square alignment and door/drawer tuning",
      "Packaging breakdown and neat workspace sweep"
    ],
    typicalProblems: [
      "Newly delivered flat-pack wardrobes missing clear assembly help",
      "Heavy bookcases or TV consoles needing secure masonry wall anchors",
      "Creaking wooden bed slats or loose dining chair joinery"
    ],
    processSteps: [
      { title: "List your pieces", detail: "Tell us what furniture arrived or needs repair." },
      { title: "Estimate visit time", detail: "We confirm expected time and pricing." },
      { title: "Assemble & anchor", detail: "Built solid, leveled, and ready for daily use." }
    ],
    relatedSlugs: ["carpentry-woodwork", "tv-mounting-shelving", "general-maintenance"],
    faqs: [
      {
        question: "Do you anchor tall wardrobes to concrete or hollow block walls?",
        answer: "Yes\u2014we bring appropriate masonry and hollow-block anchors suited to Addis Ababa wall construction."
      }
    ]
  },
  {
    id: 6,
    slug: "doors-windows",
    title: "Doors & Windows",
    amharicTitle: "\u1260\u122E\u127D \u12A5\u1293 \u1218\u1235\u12AE\u1276\u127D",
    shortDescription: "Sticking wooden doors, locksets and deadbolts, aluminum window latches, hinges, weatherstripping, and curtain tracks.",
    fullDescription: "Doors and windows take daily wear from seasonal humidity shifts and dusty winds. We plane binding timber doors, replace faulty cylinder locks, repair aluminum window handles, seal drafts, and hang heavy curtain rods cleanly.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/curtain_track_4x3.jpg",
    examples: [
      "Entry and interior lockset & deadbolt replacement",
      "Planing swollen or dragging wooden doors",
      "Aluminum sliding window rollers and latch fixes",
      "Door closer and magnetic stopper installation",
      "Heavy-duty curtain rod & blind mounting"
    ],
    whatsIncluded: [
      "Frame plumb check and hinge screw reinforcement",
      "Smooth latch alignment so locks turn without forcing",
      "Dust and draft weather-seal application where needed"
    ],
    typicalProblems: [
      "Bedroom doors swelling during rainy months and scraping tile floors",
      "Entry locks sticking or keys turning loosely in worn cylinders",
      "Curtain rods pulling out of plaster walls"
    ],
    processSteps: [
      { title: "Identify door or window type", detail: "Timber, aluminum, or steel security door." },
      { title: "Confirm lock or hardware match", detail: "We review compatible hardware options." },
      { title: "Align & secure", detail: "Smooth closing, secure locking, and clean finish." }
    ],
    relatedSlugs: ["carpentry-woodwork", "painting-finishing", "smart-home"],
    faqs: [
      {
        question: "Can you upgrade standard cylinder locks to smart locks?",
        answer: "Yes, provided your door thickness and backset match the smart lock specification\u2014we check compatibility first."
      }
    ]
  },
  {
    id: 7,
    slug: "wall-repairs-drywall",
    title: "Wall Repairs & Plaster / Drywall",
    amharicTitle: "\u12E8\u130D\u12F5\u130D\u12F3 \u1325\u1308\u1293 \u12A5\u1293 \u120D\u1235\u1295",
    shortDescription: "Plaster crack patching, masonry anchor repairs, drywall dent fixes, corner bead restoration, and smooth sanding.",
    fullDescription: "Ethiopian homes combine masonry plaster, gypsum board partitions, and painted stucco. We repair hairline settlement cracks, patch holes left by old AC brackets or anchors, and sand surfaces smooth ready for seamless paint.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/fluted_wall_framing_1797489589938.jpg",
    examples: [
      "Doorknob impact hole and gypsum board patching",
      "Settlement crack routing and flexible filling",
      "Old anchor hole filling after removing TVs or AC units",
      "Skim-coat smoothing and primer preparation"
    ],
    whatsIncluded: [
      "Loose plaster removal and substrate stabilization",
      "Multi-stage filler application and fine sanding",
      "Dust containment during sanding"
    ],
    typicalProblems: [
      "Crumbling anchor holes in hollow brick walls",
      "Visible hairline cracks above door frames",
      "Dents in gypsum partitions from furniture moves"
    ],
    processSteps: [
      { title: "Send wall photos", detail: "Close-up and wide shot of the damaged wall." },
      { title: "Repair plan", detail: "We confirm curing stages and whether touch-up painting is included." },
      { title: "Patch & blend", detail: "Smooth surface restored cleanly." }
    ],
    relatedSlugs: ["painting-finishing", "tv-mounting-shelving", "general-maintenance"],
    faqs: [
      {
        question: "Do you repair structural foundation cracks?",
        answer: "We repair cosmetic plaster and gypsum wall damage directly. If a crack suggests structural movement, we advise consulting a structural engineer first."
      }
    ]
  },
  {
    id: 8,
    slug: "tv-mounting-shelving",
    title: "TV Mounting & Shelving",
    amharicTitle: "\u1272\u126A \u12A5\u1293 \u1218\u12F0\u122D\u12F0\u122A\u12EB \u1218\u1235\u1240\u120D",
    shortDescription: "Heavy-duty masonry and partition TV mounting, cable concealment channels, floating shelves, mirrors, and gallery walls.",
    fullDescription: "Mount screens, artwork, and shelving level on the first try. We use deep masonry anchors for concrete and hollow block walls, conceal messy HDMI and power cords neatly, and space gallery frames with precision.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/tv_mounting_finished_1797490301860.jpg",
    examples: [
      "Fixed, tilt, and full-motion TV bracket mounting",
      "Paintable cord-concealment raceways",
      "Heavy mirror and framed artwork hanging",
      "Floating oak shelves and kitchen spice racks",
      "Soundbar mounting beneath wall screens"
    ],
    whatsIncluded: [
      "Wall substrate check (concrete, hollow brick, or gypsum)",
      "Laser-leveled layout with customer height confirmation",
      "Load-rated anchors and tidy cable management"
    ],
    typicalProblems: [
      "Uncertain how to mount a 65-inch TV safely on hollow block walls",
      "Crooked picture frames or shelves sagging under book weight",
      "Tangled cables hanging beneath wall-mounted screens"
    ],
    processSteps: [
      { title: "Share TV size & wall type", detail: "Let us know screen size and whether you already have a bracket." },
      { title: "Height & placement check", detail: "Confirm viewing height and outlet position on site." },
      { title: "Level mount & tidy cords", detail: "Securely anchored and tested before sign-off." }
    ],
    relatedSlugs: ["electrical", "wall-repairs-drywall", "furniture-assembly"],
    faqs: [
      {
        question: "Do I need to supply the TV wall bracket?",
        answer: "You can use your own VESA-compatible bracket or request that we include a heavy-duty bracket option in your quotation."
      }
    ]
  },
  {
    id: 9,
    slug: "kitchen-bathroom",
    title: "Kitchen & Bathroom Maintenance",
    amharicTitle: "\u12E8\u121B\u12D5\u12F5 \u1264\u1275 \u12A5\u1293 \u12E8\u1218\u1273\u1320\u1262\u12EB \u1264\u1275 \u1325\u1308\u1293",
    shortDescription: "Silicone resealing, grout touch-ups, shower enclosures, vanity hinges, exhaust fans, and drainage maintenance.",
    fullDescription: "Keep the highest-traffic rooms in your home fresh, dry, and hygienic. Boldfix handles bathroom resealing, cabinet alignment, towel rail mounting, shower door rollers, and kitchen sink fittings.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/boldfix_kitchen_hood_enhanced_1797455523829.jpg",
    examples: [
      "Mold-resistant silicone resealing around tubs and sinks",
      "Shower glass door rollers and magnetic strip replacement",
      "Vanity mirror, towel bar, and soap dispenser mounting",
      "Grout repair in shower corners",
      "Kitchen hood filter and exhaust fan upkeep"
    ],
    whatsIncluded: [
      "Complete removal of old peeling silicone before resealing",
      "Masonry-safe tile drilling without cracking ceramic tiles",
      "Watertight check on joints and seals"
    ],
    typicalProblems: [
      "Blackened or peeling silicone causing water to seep behind vanities",
      "Loose towel bars pulling out of tiled bathroom walls",
      "Glass shower doors scraping or leaking at the threshold"
    ],
    processSteps: [
      { title: "Select kitchen or bath tasks", detail: "Bundle multiple small bathroom and kitchen fixes in one visit." },
      { title: "Inspect moisture areas", detail: "Identify seals, hinges, or fixtures needing attention." },
      { title: "Clean finish", detail: "Crisp silicone lines, tight fittings, and clear curing instructions." }
    ],
    relatedSlugs: ["plumbing", "painting-finishing", "carpentry-woodwork"],
    faqs: [
      {
        question: "Can you drill into porcelain tiles without cracking them?",
        answer: "Yes. Our technicians use diamond-tipped tile bits and low-speed cooling techniques to mount accessories cleanly."
      }
    ]
  },
  {
    id: 10,
    slug: "general-maintenance",
    title: "General Home Maintenance",
    amharicTitle: "\u12A0\u1320\u1243\u120B\u12ED \u12E8\u1264\u1275 \u1325\u1308\u1293",
    shortDescription: "Your catch-all home to-do list\u2014squeaky hinges, loose handles, weather seals, caulking, and seasonal tidy-ups.",
    fullDescription: "Every home builds a list of small annoyances that don\u2019t justify calling five different tradespeople. Boldfix clears your entire multi-room list in one organized visit with transparent tracking.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/framed_art_4x3.jpg",
    examples: [
      "Multi-room hardware tightening and hinge lubrication",
      "Exterior gate latch and intercom mounting",
      "Balcony railing bolt tightening and touch-ups",
      "Smoke/CO battery replacement and detector mounting",
      "Move-in punch list clearance"
    ],
    whatsIncluded: [
      "Structured multi-task checklist completed in priority order",
      "Standard fasteners and basic consumables carried on site",
      "Clear log of completed items in your customer portal"
    ],
    typicalProblems: [
      "Ten small unfinished repairs piling up across bedrooms, kitchen, and veranda",
      "Recently purchased or rented apartment needing a full move-in readiness sweep"
    ],
    processSteps: [
      { title: "Share your running list", detail: "Add multiple tasks at once in our booking flow or portal." },
      { title: "Prioritize together", detail: "We estimate visit duration and share an upfront plan." },
      { title: "Knock out the list", detail: "One skilled technician resolves items systematically." }
    ],
    relatedSlugs: ["preventive-maintenance", "doors-windows", "furniture-assembly"],
    faqs: [
      {
        question: "Can I combine plumbing, electrical, and carpentry tasks in one booking?",
        answer: "Yes! That is one of Boldfix\u2019s core strengths\u2014select multiple categories in Step 2 of the booking funnel."
      }
    ]
  },
  {
    id: 11,
    slug: "smart-home",
    title: "Smart Home Installation",
    amharicTitle: "\u12D8\u1218\u1293\u12CA \u12E8\u1264\u1275 \u1218\u1233\u122A\u12EB \u1308\u1320\u121B",
    shortDescription: "Video doorbells, indoor/outdoor security cameras, smart locks, mesh Wi-Fi wall mounts, and smart switches.",
    fullDescription: "Modernize your Addis Ababa home with cleanly installed connected devices. We mount outdoor cameras cleanly, configure smart doorbells, install smart switches with neutral-wire checks, and neatly route mesh Wi-Fi nodes.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix (enterprise networks via specialist partners)",
    imageUrl: "/src/assets/images/boldfix_smartlock_enhanced_1797455524167.jpg",
    examples: [
      "Smart video doorbell and chime setup",
      "Outdoor Wi-Fi security camera mounting",
      "Mesh Wi-Fi router bracket installation for thick concrete walls",
      "Smart Wi-Fi light switches and motion sensors",
      "Digital keypad door lock installation"
    ],
    whatsIncluded: [
      "Signal & power availability check at mounting spots",
      "Neat masonry mounting and weatherproof sealing outdoors",
      "Walkthrough of basic device app pairing on site"
    ],
    typicalProblems: [
      "Concrete walls blocking Wi-Fi between floors in multi-story villas",
      "Security cameras bought abroad sitting unused without clean mounting"
    ],
    processSteps: [
      { title: "Share device models", detail: "Tell us which cameras, locks, or routers you want installed." },
      { title: "Wiring & wall check", detail: "We confirm power supply and wall compatibility." },
      { title: "Mount & test", detail: "Devices positioned, powered, and connected cleanly." }
    ],
    relatedSlugs: ["electrical", "doors-windows", "tv-mounting-shelving"],
    faqs: [
      {
        question: "Do smart switches work with Ethiopian 220V wiring?",
        answer: "We verify voltage rating and whether a neutral wire exists in your switch box before installation."
      }
    ]
  },
  {
    id: 12,
    slug: "property-improvement",
    title: "Property Improvement Projects",
    amharicTitle: "\u12E8\u1264\u1275 \u121B\u123B\u123B\u12EB \u1355\u122E\u1300\u12AD\u1276\u127D",
    shortDescription: "Home office conversions, reading nooks, wardrobe room upgrades, veranda lighting, and multi-day refresh projects.",
    fullDescription: "Beyond quick fixes, Boldfix coordinates multi-trade residential upgrades\u2014from transforming a spare room into a quiet home office to refreshing guest bathrooms and outdoor veranda seating areas.",
    executionScope: "partner_coordinated",
    executionScopeLabel: "Managed by Boldfix with specialist trade partners where required",
    imageUrl: "/src/assets/images/fluted_wall_finished_1797489593513.jpg",
    examples: [
      "Home office built-in desk, lighting, and cable routing",
      "Veranda shade, outdoor lighting, and seating refresh",
      "Full apartment repaint and fixture modernization before move-in",
      "Guest bathroom hardware, mirror, and lighting overhaul"
    ],
    whatsIncluded: [
      "On-site scoping assessment and itemized ETB project quotation",
      "Single Boldfix point of contact coordinating carpenters, painters, and electricians",
      "Milestone tracking and photo updates inside your customer portal"
    ],
    typicalProblems: [
      "Wanting to modernize an older residence without managing five uncoordinated subcontractors",
      "Preparing a property for family move-in or diaspora homecoming"
    ],
    processSteps: [
      { title: "Book a site assessment", detail: "Walk through the space and your goals with our project coordinator." },
      { title: "Approve itemized scope", detail: "Review transparent ETB timeline, phases, and material allowances." },
      { title: "Coordinated delivery", detail: "Supervised execution until final walkthrough sign-off." }
    ],
    relatedSlugs: ["painting-finishing", "carpentry-woodwork", "commercial-maintenance"],
    faqs: [
      {
        question: "Can diaspora homeowners coordinate improvements for family homes in Addis Ababa?",
        answer: "Yes. You can approve quotations, track progress, upload instructions, and settle verified invoices through the customer portal and WhatsApp."
      }
    ]
  },
  {
    id: 13,
    slug: "preventive-maintenance",
    title: "Preventive Maintenance",
    amharicTitle: "\u1245\u12F5\u1218-\u1218\u12A8\u120B\u12A8\u12EB \u1325\u1308\u1293",
    shortDescription: "Pre-Kiremt roof & gutter checks, water tank valve inspections, door seal tune-ups, and semi-annual home checklists.",
    fullDescription: "Prevent costly water damage and sudden breakdowns before they happen. Boldfix\u2019s preventive checklists prepare your home for Addis Ababa\u2019s rainy Kiremt season and keep plumbing, electrical, and carpentry hardware working smoothly year-round.",
    executionScope: "direct",
    executionScopeLabel: "Performed directly by Boldfix technicians",
    imageUrl: "/src/assets/images/wall_putty_skimming_1797490303670.jpg",
    examples: [
      "Pre-rainy-season gutter clearing and window seal inspection",
      "Water pump, tank float valve, and filter housing check",
      "Door hinge, lock, and sliding track lubrication",
      "GFCI/breaker trip check and smoke detector testing"
    ],
    whatsIncluded: [
      "Structured multi-point residential inspection checklist",
      "Minor adjustments completed on the spot",
      "Digital condition summary logged in your property history"
    ],
    typicalProblems: [
      "Blocked balcony or roof drains overflowing during heavy July/August rains",
      "Small undetected under-sink drips warping kitchen cabinetry over months"
    ],
    processSteps: [
      { title: "Schedule seasonal check", detail: "Ideal before Kiremt or as part of a Home Care plan." },
      { title: "Room-by-room inspection", detail: "Technician evaluates plumbing, doors, seals, and fixtures." },
      { title: "Preventive report", detail: "Receive clear notes and optional follow-up quotes." }
    ],
    relatedSlugs: ["general-maintenance", "plumbing", "doors-windows"],
    faqs: [
      {
        question: "Is preventive maintenance included in Home Care memberships?",
        answer: "Yes, scheduled preventive inspections can be included depending on the membership tier configured for your home."
      }
    ]
  },
  {
    id: 14,
    slug: "commercial-maintenance",
    title: "Commercial & Office Maintenance",
    amharicTitle: "\u12E8\u1295\u130D\u12F5 \u12A5\u1293 \u1262\u122E \u1325\u1308\u1293",
    shortDescription: "Reliable facility upkeep for Addis Ababa offices, clinics, cafes, diplomatic residences, and boutique properties.",
    fullDescription: "Keep your workspace presentable, safe, and uninterrupted. Boldfix supports offices, NGOs, clinics, and hospitality spaces with scheduled maintenance, lighting updates, furniture repairs, and documented invoicing.",
    executionScope: "partner_coordinated",
    executionScopeLabel: "Direct handyman upkeep + licensed partner coordination for specialized systems",
    imageUrl: "/src/assets/images/mercy_corps_paint_1797489564737.jpg",
    examples: [
      "Workstation assembly, monitor arms, and cable routing",
      "Office door closers, access locks, and glass partitions",
      "Restroom fixture maintenance and lighting replacements",
      "Scheduled monthly facility walkthroughs with formal ETB invoicing"
    ],
    whatsIncluded: [
      "Dedicated business coordinator and documented work orders",
      "Formal quotations and verifiable ETB invoices",
      "Off-hours scheduling options where arranged in advance"
    ],
    typicalProblems: [
      "Small office repairs distracting staff or waiting weeks for unreliable freelancers",
      "Need for proper receipts, quotations, and organized maintenance records for accounting"
    ],
    processSteps: [
      { title: "Request facility walkthrough", detail: "Tell us your property size and operational hours." },
      { title: "Custom maintenance schedule", detail: "Choose on-demand calls or recurring monthly support." },
      { title: "Documented execution", detail: "Clear job logs and invoice history in your portal." }
    ],
    relatedSlugs: ["property-improvement", "electrical", "general-maintenance"],
    faqs: [
      {
        question: "Do you provide formal ETB quotations and invoices for organizations?",
        answer: "Yes. Quotations, payment reference tracking, and invoices are available directly in the portal."
      }
    ]
  }
];

// src/utils/wpRuntime.ts
function normalizeRoute(route) {
  const cleaned = route.trim().replace(/^#/, "");
  if (!cleaned) return "/";
  const [pathOnly] = cleaned.split(/[?#]/);
  const withLeadingSlash = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  const collapsed = withLeadingSlash.replace(/\/{2,}/g, "/");
  if (collapsed === "/") return "/";
  const lastSegment = collapsed.split("/").filter(Boolean).pop() || "";
  if (lastSegment.includes(".")) {
    return collapsed;
  }
  return collapsed.endsWith("/") ? collapsed : `${collapsed}/`;
}
function stripLangPrefix(route) {
  const normalized = normalizeRoute(route);
  if (normalized === "/am/") {
    return { lang: "am", baseRoute: "/" };
  }
  if (normalized.startsWith("/am/")) {
    const rest = normalized.slice(3);
    return { lang: "am", baseRoute: normalizeRoute(rest) };
  }
  return { lang: "en", baseRoute: normalized };
}

// src/utils/seo.ts
var DEFAULT_PRODUCTION_SITE_URL = "https://boldfix.et";
var STATIC_PUBLIC_ROUTES = [
  "/",
  "/services/",
  "/how-it-works/",
  "/pricing/",
  "/professionals/",
  "/reviews/",
  "/about/",
  "/service-areas/",
  "/faqs/",
  "/book/",
  "/contact/",
  "/privacy/",
  "/terms/"
];
var APP_ONLY_ROUTES = ["/login/", "/register/", "/portal/", "/admin/"];
function getEnglishPublicRoutes() {
  return [
    ...STATIC_PUBLIC_ROUTES,
    ...SERVICE_CATEGORIES.map((s) => `/services/${s.slug}/`)
  ];
}
function getAllPrerenderRoutes() {
  const enRoutes = getEnglishPublicRoutes();
  const amRoutes = enRoutes.map((r) => r === "/" ? "/am/" : `/am${r}`);
  return [...enRoutes, ...amRoutes];
}
function normalizeSiteUrl(rawUrl) {
  const cleaned = (rawUrl || "").trim().replace(/\/+$/, "");
  if (!cleaned) return DEFAULT_PRODUCTION_SITE_URL;
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}
function getAlternateUrls(route, siteUrl) {
  const base = normalizeSiteUrl(siteUrl);
  const { baseRoute } = stripLangPrefix(route);
  if (baseRoute === "/404/" || APP_ONLY_ROUTES.includes(baseRoute) || baseRoute.startsWith("/__")) {
    return null;
  }
  const isKnownStatic = STATIC_PUBLIC_ROUTES.includes(baseRoute);
  const isKnownService = baseRoute.startsWith("/services/") && SERVICE_CATEGORIES.some((s) => baseRoute === `/services/${s.slug}/`);
  if (!isKnownStatic && !isKnownService) {
    return null;
  }
  const enUrl = baseRoute === "/" ? `${base}/` : `${base}${baseRoute}`;
  const amUrl = baseRoute === "/" ? `${base}/am/` : `${base}/am${baseRoute}`;
  return {
    en: enUrl,
    am: amUrl,
    xDefault: enUrl
  };
}
function buildLlmsTxt(siteUrl) {
  const base = normalizeSiteUrl(siteUrl);
  const addisNeighborhoods = DEFAULT_SERVICE_AREAS.find((c) => c.city === "Addis Ababa")?.neighborhoods.map((n) => `${n.name} (${n.subCity})`).join(", ") || "Addis Ababa";
  const expansionCities = DEFAULT_SERVICE_AREAS.filter((c) => c.status === "planned").map((c) => c.city).join(", ");
  return [
    `# ${DEFAULT_BUSINESS_CONFIG.companyName}`,
    ``,
    `> One Call. The Bold Fix. Ethiopia's organized residential and commercial handyman maintenance company based in Addis Ababa, with full English and Amharic support and transparent Ethiopian Birr (ETB) quoting.`,
    ``,
    `## Key Business Facts`,
    `- **Legal / Brand Name**: ${DEFAULT_BUSINESS_CONFIG.companyName} (\u1266\u120D\u12F5\u134A\u12AD\u1235 \u12E8\u1264\u1275 \u1325\u1308\u1293 \u12A0\u1308\u120D\u130D\u120E\u1275)`,
    `- **Website (English)**: ${base}/`,
    `- **Website (Amharic)**: ${base}/am/`,
    `- **Phone & WhatsApp**: ${DEFAULT_BUSINESS_CONFIG.phoneDisplay} (https://wa.me/251944715995)`,
    `- **Email**: ${DEFAULT_BUSINESS_CONFIG.email}`,
    `- **Office Location**: ${DEFAULT_BUSINESS_CONFIG.officeAddress}`,
    `- **GPS Coordinates**: 9.024739, 38.8236771`,
    `- **Working Hours**: ${DEFAULT_BUSINESS_CONFIG.workingHours}`,
    `- **Google Business Profile**: ${DEFAULT_BUSINESS_CONFIG.googleBusinessProfileUrl}`,
    `- **Pricing & Payments**: Custom quotes & invoices in Ethiopian Birr (ETB); accepted via Telebirr, CBE Birr, and local bank transfer.`,
    ``,
    `## Service Areas`,
    `- **Active Primary Coverage (Addis Ababa)**: ${addisNeighborhoods}`,
    `- **Planned Ethiopian Expansion Cities**: ${expansionCities}`,
    ``,
    `## 14 Service Categories`,
    ...SERVICE_CATEGORIES.map(
      (s) => `- [${s.title} (${s.amharicTitle})](${base}/services/${s.slug}/): ${s.shortDescription} [${s.executionScope === "direct" ? "Performed directly by Boldfix" : "Managed with licensed partners where required"}]`
    ),
    ``,
    `## Trusted Organizations & Clinics Served`,
    ...TRUSTED_CLIENTS.map((c) => `- ${c.name} (${c.sector})`),
    ``,
    `## Core Pages (English & Amharic)`,
    `- [Homepage](${base}/) | [\u12A0\u121B\u122D\u129B](${base}/am/)`,
    `- [All Services](${base}/services/) | [\u12A0\u121B\u122D\u129B](${base}/am/services/)`,
    `- [How It Works](${base}/how-it-works/) | [\u12A0\u121B\u122D\u129B](${base}/am/how-it-works/)`,
    `- [Home Care Membership Plans](${base}/pricing/) | [\u12A0\u121B\u122D\u129B](${base}/am/pricing/)`,
    `- [Our Professionals](${base}/professionals/) | [\u12A0\u121B\u122D\u129B](${base}/am/professionals/)`,
    `- [Reviews & Before/After Projects](${base}/reviews/) | [\u12A0\u121B\u122D\u129B](${base}/am/reviews/)`,
    `- [Service Areas](${base}/service-areas/) | [\u12A0\u121B\u122D\u129B](${base}/am/service-areas/)`,
    `- [Frequently Asked Questions](${base}/faqs/) | [\u12A0\u121B\u122D\u129B](${base}/am/faqs/)`,
    `- [Book a Service or Free Assessment](${base}/book/) | [\u12A0\u121B\u122D\u129B](${base}/am/book/)`,
    `- [Contact Us](${base}/contact/) | [\u12A0\u121B\u122D\u129B](${base}/am/contact/)`,
    ``,
    `## Common Questions`,
    ...DEFAULT_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, ``])
  ].join("\n");
}
function buildSitemapXml(siteUrl, routes = getAllPrerenderRoutes()) {
  const base = normalizeSiteUrl(siteUrl);
  const lastmod = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const urlNodes = routes.map((route) => {
    const normalized = normalizeRoute(route);
    const { baseRoute } = stripLangPrefix(normalized);
    const loc = `${base}${normalized}`;
    const priority = baseRoute === "/" ? "1.0" : baseRoute === "/services/" || baseRoute === "/book/" ? "0.9" : "0.8";
    const alternates = getAlternateUrls(normalized, base);
    const xhtmlLines = alternates ? [
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(alternates.en)}" />`,
      `    <xhtml:link rel="alternate" hreflang="am" href="${escapeXml(alternates.am)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(alternates.xDefault)}" />`
    ] : [];
    return [
      `  <url>`,
      `    <loc>${escapeXml(loc)}</loc>`,
      ...xhtmlLines,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>weekly</changefreq>`,
      `    <priority>${priority}</priority>`,
      `  </url>`
    ].join("\n");
  }).join("\n");
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    urlNodes,
    `</urlset>`
  ].join("\n");
}
function buildRobotsTxt(siteUrl) {
  const base = normalizeSiteUrl(siteUrl);
  const sharedDisallows = [
    `Disallow: /login`,
    `Disallow: /register`,
    `Disallow: /portal`,
    `Disallow: /admin`,
    `Disallow: /api/`
  ];
  return [
    `User-agent: *`,
    `Allow: /`,
    ...sharedDisallows,
    ``,
    `# Generative AI Search Crawlers (GEO)`,
    `User-agent: OAI-SearchBot`,
    `Allow: /`,
    ...sharedDisallows,
    ``,
    `User-agent: PerplexityBot`,
    `Allow: /`,
    ...sharedDisallows,
    ``,
    `User-agent: ClaudeBot`,
    `Allow: /`,
    ...sharedDisallows,
    ``,
    `User-agent: Google-Extended`,
    `Allow: /`,
    ...sharedDisallows,
    ``,
    `Sitemap: ${base}/sitemap.xml`,
    ``
  ].join("\n");
}
function buildStaticSiteDataJson() {
  const { smsProviderStatus: _omitted, ...publicBusiness } = DEFAULT_BUSINESS_CONFIG;
  return JSON.stringify(
    {
      business: publicBusiness,
      serviceAreas: DEFAULT_SERVICE_AREAS,
      membershipPlans: DEFAULT_MEMBERSHIP_PLANS,
      faqs: DEFAULT_FAQS,
      projectShowcases: DEFAULT_PROJECT_SHOWCASES,
      professionals: [],
      reviews: DEFAULT_REVIEWS
    },
    null,
    2
  );
}
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function escapeXml(value) {
  return escapeHtml(value).replace(/'/g, "&apos;");
}

// src/db/queries.ts
import { and, desc, eq } from "drizzle-orm";

// src/db/index.ts
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  contactMessages: () => contactMessages,
  enquiries: () => enquiries,
  invoices: () => invoices,
  memberships: () => memberships,
  paymentSubmissions: () => paymentSubmissions,
  professionals: () => professionals,
  properties: () => properties,
  quotations: () => quotations,
  reviews: () => reviews,
  siteConfigs: () => siteConfigs,
  tasks: () => tasks,
  users: () => users,
  usersRelations: () => usersRelations
});
import { relations } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp
} from "drizzle-orm/pg-core";
var users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull(),
  fullName: text("full_name").notNull().default(""),
  phone: text("phone").notNull().default(""),
  role: text("role").notNull().default("customer"),
  // 'customer' | 'admin'
  preferredLanguage: text("preferred_language").notNull().default("en"),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  label: text("label").notNull(),
  city: text("city").notNull().default("Addis Ababa"),
  neighborhood: text("neighborhood").notNull(),
  propertyType: text("property_type").notNull(),
  propertySize: text("property_size").notNull().default(""),
  addressInstructions: text("address_instructions").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var siteConfigs = pgTable("site_configs", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  valueJson: jsonb("value_json").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var professionals = pgTable("professionals", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  roleTitle: text("role_title").notNull(),
  specialization: text("specialization").notNull(),
  experienceLabel: text("experience_label").notNull(),
  skillsJson: jsonb("skills_json").$type().notNull().default([]),
  bio: text("bio").notNull(),
  photoUrl: text("photo_url").notNull().default(""),
  status: text("status").notNull().default("Active"),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  neighborhood: text("neighborhood").notNull(),
  city: text("city").notNull().default("Addis Ababa"),
  rating: integer("rating").notNull().default(5),
  content: text("content").notNull(),
  serviceCategory: text("service_category").notNull().default("General Home Maintenance"),
  photoUrl: text("photo_url").notNull().default(""),
  isVerified: boolean("is_verified").notNull().default(true),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  referenceCode: text("reference_code").notNull().unique(),
  userId: integer("user_id").references(() => users.id),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  city: text("city").notNull().default("Addis Ababa"),
  neighborhood: text("neighborhood").notNull(),
  propertyType: text("property_type").notNull(),
  propertySize: text("property_size").notNull().default(""),
  addressInstructions: text("address_instructions").notNull().default(""),
  serviceType: text("service_type").notNull(),
  // 'individual' | 'assessment' | 'membership' | 'project'
  selectedServicesJson: jsonb("selected_services_json").$type().notNull().default([]),
  description: text("description").notNull(),
  priority: text("priority").notNull().default("Standard"),
  preferredDate: text("preferred_date").notNull().default(""),
  preferredTime: text("preferred_time").notNull().default(""),
  notes: text("notes").notNull().default(""),
  photosJson: jsonb("photos_json").$type().notNull().default([]),
  status: text("status").notNull().default("Received"),
  assignedProfessionalName: text("assigned_professional_name").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  propertyId: integer("property_id").references(() => properties.id),
  title: text("title").notNull(),
  categorySlug: text("category_slug").notNull(),
  description: text("description").notNull().default(""),
  priority: text("priority").notNull().default("Standard"),
  status: text("status").notNull().default("Submitted"),
  photosJson: jsonb("photos_json").$type().notNull().default([]),
  assignedProfessionalName: text("assigned_professional_name").notNull().default(""),
  scheduledVisitDate: text("scheduled_visit_date").notNull().default(""),
  scheduledVisitWindow: text("scheduled_visit_window").notNull().default(""),
  latestUpdate: text("latest_update").notNull().default("Logged in your Boldfix task list."),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var quotations = pgTable("quotations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  taskId: integer("task_id").references(() => tasks.id),
  referenceCode: text("reference_code").notNull().unique(),
  title: text("title").notNull(),
  scopeSummary: text("scope_summary").notNull(),
  lineItemsJson: jsonb("line_items_json").$type().notNull().default([]),
  totalEtb: integer("total_etb").notNull(),
  status: text("status").notNull().default("Pending Review"),
  // 'Pending Review' | 'Approved' | 'Declined'
  customerNote: text("customer_note").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  respondedAt: timestamp("responded_at")
});
var invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  quotationId: integer("quotation_id").references(() => quotations.id),
  invoiceNumber: text("invoice_number").notNull().unique(),
  title: text("title").notNull(),
  amountEtb: integer("amount_etb").notNull(),
  paidVerifiedEtb: integer("paid_verified_etb").notNull().default(0),
  refundedEtb: integer("refunded_etb").notNull().default(0),
  status: text("status").notNull().default("Unpaid"),
  // 'Unpaid' | 'Verification Pending' | 'Partially Paid' | 'Paid' | 'Refunded'
  dueDate: text("due_date").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var paymentSubmissions = pgTable("payment_submissions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  invoiceId: integer("invoice_id").references(() => invoices.id).notNull(),
  method: text("method").notNull(),
  // 'Telebirr' | 'CBE Birr' | 'Bank Transfer'
  amountEtb: integer("amount_etb").notNull(),
  transactionRef: text("transaction_ref").notNull(),
  receiptDataUrl: text("receipt_data_url").notNull().default(""),
  notes: text("notes").notNull().default(""),
  verificationStatus: text("verification_status").notNull().default("Pending Verification"),
  // 'Pending Verification' | 'Verified' | 'Rejected'
  adminNote: text("admin_note").notNull().default(""),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  verifiedAt: timestamp("verified_at")
});
var memberships = pgTable("memberships", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  planId: text("plan_id").notNull(),
  planName: text("plan_name").notNull(),
  status: text("status").notNull().default("Enquiry"),
  visitsTotal: integer("visits_total").notNull().default(0),
  visitsUsed: integer("visits_used").notNull().default(0),
  priceEtb: integer("price_etb").notNull().default(0),
  billingCycle: text("billing_cycle").notNull().default("Annual"),
  renewalDate: text("renewal_date").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var usersRelations = relations(users, ({ many }) => ({
  properties: many(properties),
  tasks: many(tasks),
  quotations: many(quotations),
  invoices: many(invoices),
  memberships: many(memberships)
}));

// src/db/index.ts
var createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env["SQL_HOST"],
      user: process.env["SQL_USER"],
      password: process.env["SQL_PASSWORD"],
      database: process.env["SQL_DB_NAME"],
      max: 10,
      connectionTimeoutMillis: 15e3
    });
    global._postgresPool.on("error", (err) => {
      console.error("Unexpected error on idle SQL pool client:", err);
    });
  }
  return global._postgresPool;
};
var pool = createPool();
var db = drizzle(pool, { schema: schema_exports });

// src/utils/boldfixLogic.ts
function normalizeEthiopianPhone(raw) {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("+251")) {
    const rest = cleaned.slice(4);
    if (/^[79]\d{8}$/.test(rest)) {
      return `+251${rest}`;
    }
    return "";
  }
  if (cleaned.startsWith("251")) {
    const rest = cleaned.slice(3);
    if (/^[79]\d{8}$/.test(rest)) {
      return `+251${rest}`;
    }
    return "";
  }
  if (cleaned.startsWith("0")) {
    const rest = cleaned.slice(1);
    if (/^[79]\d{8}$/.test(rest)) {
      return `+251${rest}`;
    }
    return "";
  }
  if (/^[79]\d{8}$/.test(cleaned)) {
    return `+251${cleaned}`;
  }
  return "";
}
function isValidEthiopianPhone(raw) {
  return normalizeEthiopianPhone(raw) !== "";
}
function generateEnquiryReference(date = /* @__PURE__ */ new Date(), suffixNum) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const code = suffixNum !== void 0 ? String(suffixNum).padStart(4, "0").slice(-4) : String(Math.floor(1e3 + Math.random() * 9e3));
  return `BFX-${year}${month}${day}-${code}`;
}
function validateBookingStep1(data, lang = "en") {
  const errors = {};
  if (!data.customerName.trim() || data.customerName.trim().length < 2) {
    errors.customerName = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u1219\u1209 \u1235\u121D\u12CE\u1295 \u12EB\u1235\u1308\u1261\u1362" : "Please enter your full name.";
  }
  if (!isValidEthiopianPhone(data.phone)) {
    errors.phone = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u1275\u12AD\u12AD\u1208\u129B \u12E8\u12A2\u1275\u12EE\u1335\u12EB \u1235\u120D\u12AD \u1241\u1325\u122D (+251 9... \u12C8\u12ED\u121D 09...) \u12EB\u1235\u1308\u1261\u1362" : "Enter a valid Ethiopian mobile number (e.g. +251 91 123 4567 or 0911234567).";
  }
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u1275\u12AD\u12AD\u1208\u129B \u12A2\u121C\u12ED\u120D \u12EB\u1235\u1308\u1261 \u12C8\u12ED\u121D \u1263\u12F6 \u12ED\u1270\u12C9\u1275\u1362" : "Please enter a valid email address or leave this field blank.";
  }
  if (!data.city.trim()) {
    errors.city = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u12A8\u1270\u121B \u12ED\u121D\u1228\u1321\u1362" : "Please select your city.";
  }
  if (!data.neighborhood.trim()) {
    errors.neighborhood = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u1230\u1348\u122D\u12CE\u1295 \u12ED\u121D\u1228\u1321 \u12C8\u12ED\u121D \u12EB\u1235\u1308\u1261\u1362" : "Please select or enter your neighborhood.";
  }
  if (!data.propertyType.trim()) {
    errors.propertyType = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u12E8\u1295\u1265\u1228\u1275 \u12A0\u12ED\u1290\u1275 \u12ED\u121D\u1228\u1321\u1362" : "Please select your property type.";
  }
  return errors;
}
function validateBookingStep2(data, lang = "en") {
  const errors = {};
  if (data.selectedServices.length === 0) {
    errors.selectedServices = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u1262\u12EB\u1295\u1235 \u12A0\u1295\u12F5 \u12E8\u12A0\u1308\u120D\u130D\u120E\u1275 \u12D8\u122D\u134D \u12ED\u121D\u1228\u1321\u1362" : "Please select at least one service category.";
  }
  if (!data.description.trim() || data.description.trim().length < 10) {
    errors.description = lang === "am" ? "\u12A5\u1263\u12AD\u12CE \u121D\u1295 \u1325\u1308\u1293 \u12A5\u1295\u12F0\u121A\u12EB\u1235\u1348\u120D\u130D \u1262\u12EB\u1295\u1235 \u126010 \u134A\u12F0\u120B\u1275 \u12ED\u130D\u1208\u1339\u1362" : "Please describe what needs attention (at least 10 characters).";
  }
  return errors;
}

// src/db/queries.ts
var DEFAULT_ADMIN_EMAILS = ["boldfixhandy@gmail.com"];
function isAdminEmail(email) {
  if (!email) return false;
  const extra = (process.env["ADMIN_EMAILS"] || "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  const all = /* @__PURE__ */ new Set([...DEFAULT_ADMIN_EMAILS, ...extra]);
  return all.has(email.trim().toLowerCase());
}
async function getOrCreateUser(uid, email, fullName = "") {
  try {
    const role = isAdminEmail(email) ? "admin" : "customer";
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (existing[0]) {
      if (existing[0].email !== email || role === "admin" && existing[0].role !== "admin") {
        const updated = await db.update(users).set({ email, role }).where(eq(users.id, existing[0].id)).returning();
        return updated[0];
      }
      return existing[0];
    }
    const inserted = await db.insert(users).values({
      uid,
      email,
      fullName: fullName || email.split("@")[0] || "Homeowner",
      role
    }).onConflictDoUpdate({
      target: users.uid,
      set: { email, role }
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Database user upsert failed:", error);
    throw new Error("Unable to load user profile. Please try again.", { cause: error });
  }
}
async function updateUserProfile(userId, payload) {
  try {
    const updated = await db.update(users).set({
      fullName: payload.fullName.trim().slice(0, 120),
      phone: payload.phone.trim().slice(0, 32),
      preferredLanguage: payload.preferredLanguage
    }).where(eq(users.id, userId)).returning();
    return updated[0];
  } catch (error) {
    console.error("Failed to update user profile:", error);
    throw new Error("Unable to save profile changes.", { cause: error });
  }
}
async function getConfigByKey(key, fallback) {
  try {
    const row = await db.select().from(siteConfigs).where(eq(siteConfigs.key, key)).limit(1);
    if (row[0]) {
      return row[0].valueJson;
    }
    await db.insert(siteConfigs).values({ key, valueJson: fallback }).onConflictDoNothing({ target: siteConfigs.key });
    return fallback;
  } catch (error) {
    console.error(`Failed reading config key "${key}":`, error);
    return fallback;
  }
}
async function setConfigByKey(key, value) {
  try {
    const result = await db.insert(siteConfigs).values({
      key,
      valueJson: value,
      updatedAt: /* @__PURE__ */ new Date()
    }).onConflictDoUpdate({
      target: siteConfigs.key,
      set: {
        valueJson: value,
        updatedAt: /* @__PURE__ */ new Date()
      }
    }).returning();
    return result[0];
  } catch (error) {
    console.error(`Failed writing config key "${key}":`, error);
    throw new Error("Unable to save configuration.", { cause: error });
  }
}
async function getPublicSiteData() {
  try {
    const [
      business,
      serviceAreas,
      membershipPlans,
      faqs,
      projectShowcases,
      staffList,
      reviewList
    ] = await Promise.all([
      getConfigByKey("business", DEFAULT_BUSINESS_CONFIG),
      getConfigByKey("service_areas", DEFAULT_SERVICE_AREAS),
      getConfigByKey("membership_plans", DEFAULT_MEMBERSHIP_PLANS),
      getConfigByKey(
        "faqs",
        DEFAULT_FAQS
      ),
      getConfigByKey("project_showcases", DEFAULT_PROJECT_SHOWCASES),
      db.select().from(professionals).where(eq(professionals.isPublished, true)).orderBy(professionals.sortOrder, professionals.id),
      db.select().from(reviews).where(eq(reviews.published, true)).orderBy(desc(reviews.createdAt)).limit(30)
    ]);
    return {
      business,
      serviceAreas,
      membershipPlans,
      faqs,
      projectShowcases,
      professionals: staffList,
      reviews: reviewList.length > 0 ? reviewList : DEFAULT_REVIEWS
    };
  } catch (error) {
    console.error("Failed to fetch public site data:", error);
    throw new Error("Unable to load site configuration.", { cause: error });
  }
}
async function createBookingEnquiry(input) {
  try {
    const referenceCode = generateEnquiryReference();
    const inserted = await db.insert(enquiries).values({
      referenceCode,
      userId: input.userId ?? null,
      customerName: input.customerName.trim().slice(0, 120),
      phone: input.phone.trim().slice(0, 32),
      email: input.email.trim().slice(0, 120),
      city: input.city.trim().slice(0, 80),
      neighborhood: input.neighborhood.trim().slice(0, 80),
      propertyType: input.propertyType.trim().slice(0, 60),
      propertySize: input.propertySize.trim().slice(0, 60),
      addressInstructions: input.addressInstructions.trim().slice(0, 500),
      serviceType: input.serviceType.trim().slice(0, 40),
      selectedServicesJson: input.selectedServices.slice(0, 14),
      description: input.description.trim().slice(0, 2e3),
      priority: input.priority.trim().slice(0, 40),
      preferredDate: input.preferredDate.trim().slice(0, 32),
      preferredTime: input.preferredTime.trim().slice(0, 40),
      notes: input.notes.trim().slice(0, 1e3),
      photosJson: input.photos.slice(0, 4),
      status: "Received"
    }).returning();
    const enquiry = inserted[0];
    if (input.userId) {
      const primaryCategory = input.selectedServices[0]?.categorySlug || "general-maintenance";
      const titleSummary = input.selectedServices.map((s) => s.categoryTitle).join(", ") || "Home Assessment Request";
      await db.insert(tasks).values({
        userId: input.userId,
        title: `${titleSummary} (${referenceCode})`,
        categorySlug: primaryCategory,
        description: input.description.trim().slice(0, 2e3),
        priority: input.priority.trim().slice(0, 40),
        status: "Submitted",
        photosJson: input.photos.slice(0, 4),
        scheduledVisitDate: input.preferredDate.trim().slice(0, 32),
        scheduledVisitWindow: input.preferredTime.trim().slice(0, 40),
        latestUpdate: `Request ${referenceCode} received. Boldfix coordinator reviewing scope.`
      });
    }
    return enquiry;
  } catch (error) {
    console.error("Failed creating booking enquiry:", error);
    throw new Error("Unable to submit your request right now. Please try again.", { cause: error });
  }
}
async function createContactSubmission(input) {
  try {
    const inserted = await db.insert(contactMessages).values({
      name: input.name.trim().slice(0, 120),
      phone: input.phone.trim().slice(0, 32),
      email: input.email.trim().slice(0, 120),
      subject: input.subject.trim().slice(0, 160),
      message: input.message.trim().slice(0, 2e3)
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed creating contact message:", error);
    throw new Error("Unable to send message right now.", { cause: error });
  }
}
async function getUserPortalData(userId) {
  try {
    const [
      userProperties,
      userTasks,
      userQuotations,
      userInvoices,
      userPayments,
      userMemberships,
      userEnquiries
    ] = await Promise.all([
      db.select().from(properties).where(eq(properties.userId, userId)).orderBy(desc(properties.createdAt)),
      db.select().from(tasks).where(eq(tasks.userId, userId)).orderBy(desc(tasks.updatedAt)),
      db.select().from(quotations).where(eq(quotations.userId, userId)).orderBy(desc(quotations.createdAt)),
      db.select().from(invoices).where(eq(invoices.userId, userId)).orderBy(desc(invoices.createdAt)),
      db.select().from(paymentSubmissions).where(eq(paymentSubmissions.userId, userId)).orderBy(desc(paymentSubmissions.submittedAt)),
      db.select().from(memberships).where(eq(memberships.userId, userId)).orderBy(desc(memberships.createdAt)),
      db.select().from(enquiries).where(eq(enquiries.userId, userId)).orderBy(desc(enquiries.createdAt))
    ]);
    return {
      properties: userProperties,
      tasks: userTasks,
      quotations: userQuotations,
      invoices: userInvoices,
      payments: userPayments,
      memberships: userMemberships,
      enquiries: userEnquiries
    };
  } catch (error) {
    console.error("Failed to fetch portal data:", error);
    throw new Error("Unable to load your customer portal.", { cause: error });
  }
}
async function addUserProperty(userId, input) {
  try {
    const inserted = await db.insert(properties).values({
      userId,
      label: input.label.trim().slice(0, 100),
      city: input.city.trim().slice(0, 80) || "Addis Ababa",
      neighborhood: input.neighborhood.trim().slice(0, 80),
      propertyType: input.propertyType.trim().slice(0, 60),
      propertySize: input.propertySize.trim().slice(0, 60),
      addressInstructions: input.addressInstructions.trim().slice(0, 400)
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed adding property:", error);
    throw new Error("Unable to add property.", { cause: error });
  }
}
async function addUserTask(userId, input) {
  try {
    if (input.propertyId !== null) {
      const propCheck = await db.select({ id: properties.id }).from(properties).where(and(eq(properties.id, input.propertyId), eq(properties.userId, userId))).limit(1);
      if (!propCheck[0]) {
        throw new Error("Invalid property selection.");
      }
    }
    const inserted = await db.insert(tasks).values({
      userId,
      propertyId: input.propertyId,
      title: input.title.trim().slice(0, 160),
      categorySlug: input.categorySlug.trim().slice(0, 60),
      description: input.description.trim().slice(0, 2e3),
      priority: input.priority.trim().slice(0, 40),
      status: "Submitted",
      photosJson: input.photos.slice(0, 4),
      scheduledVisitDate: input.scheduledVisitDate.trim().slice(0, 32),
      scheduledVisitWindow: input.scheduledVisitWindow.trim().slice(0, 40),
      latestUpdate: "Added to your property maintenance list."
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed adding task:", error);
    throw new Error("Unable to save maintenance task.", { cause: error });
  }
}
async function respondUserQuotation(userId, quotationId, decision, customerNote) {
  try {
    const existing = await db.select().from(quotations).where(and(eq(quotations.id, quotationId), eq(quotations.userId, userId))).limit(1);
    if (!existing[0]) {
      return null;
    }
    const updated = await db.update(quotations).set({
      status: decision,
      customerNote: customerNote.trim().slice(0, 500),
      respondedAt: /* @__PURE__ */ new Date()
    }).where(and(eq(quotations.id, quotationId), eq(quotations.userId, userId))).returning();
    if (decision === "Approved") {
      const existingInvoice = await db.select().from(invoices).where(eq(invoices.quotationId, quotationId)).limit(1);
      if (!existingInvoice[0]) {
        const invNum = `INV-${existing[0].referenceCode.replace(/^QUO-/, "")}`;
        await db.insert(invoices).values({
          userId,
          quotationId,
          invoiceNumber: invNum,
          title: existing[0].title,
          amountEtb: existing[0].totalEtb,
          status: "Unpaid",
          dueDate: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)
        });
      }
    }
    return updated[0];
  } catch (error) {
    console.error("Failed updating quotation:", error);
    throw new Error("Unable to update quotation response.", { cause: error });
  }
}
async function submitUserPaymentProof(userId, input) {
  try {
    const inv = await db.select().from(invoices).where(and(eq(invoices.id, input.invoiceId), eq(invoices.userId, userId))).limit(1);
    if (!inv[0]) {
      return null;
    }
    const inserted = await db.insert(paymentSubmissions).values({
      userId,
      invoiceId: input.invoiceId,
      method: input.method.trim().slice(0, 40),
      amountEtb: Math.max(1, Math.round(input.amountEtb)),
      transactionRef: input.transactionRef.trim().slice(0, 120),
      receiptDataUrl: input.receiptDataUrl.slice(0, 45e4),
      notes: input.notes.trim().slice(0, 500),
      verificationStatus: "Pending Verification"
    }).returning();
    await db.update(invoices).set({ status: "Verification Pending" }).where(eq(invoices.id, input.invoiceId));
    return inserted[0];
  } catch (error) {
    console.error("Failed submitting payment proof:", error);
    throw new Error("Unable to submit payment reference.", { cause: error });
  }
}
async function getAdminOverview() {
  try {
    const [allEnquiries, allProfessionals, allReviews, allPayments, allContacts, allUsers] = await Promise.all([
      db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(50),
      db.select().from(professionals).orderBy(professionals.sortOrder, professionals.id),
      db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(50),
      db.select().from(paymentSubmissions).orderBy(desc(paymentSubmissions.submittedAt)).limit(50),
      db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(50),
      db.select({
        id: users.id,
        email: users.email,
        fullName: users.fullName,
        phone: users.phone,
        role: users.role
      }).from(users).orderBy(desc(users.createdAt)).limit(50)
    ]);
    return {
      enquiries: allEnquiries,
      professionals: allProfessionals,
      reviews: allReviews,
      payments: allPayments,
      contacts: allContacts,
      customers: allUsers
    };
  } catch (error) {
    console.error("Failed loading admin overview:", error);
    throw new Error("Unable to load admin console data.", { cause: error });
  }
}
async function upsertProfessionalRecord(input) {
  try {
    if (input.id) {
      const updated = await db.update(professionals).set({
        name: input.name.trim(),
        roleTitle: input.roleTitle.trim(),
        specialization: input.specialization.trim(),
        experienceLabel: input.experienceLabel.trim(),
        skillsJson: input.skills,
        bio: input.bio.trim(),
        photoUrl: input.photoUrl.trim(),
        status: input.status.trim(),
        isPublished: input.isPublished
      }).where(eq(professionals.id, input.id)).returning();
      return updated[0];
    }
    const inserted = await db.insert(professionals).values({
      name: input.name.trim(),
      roleTitle: input.roleTitle.trim(),
      specialization: input.specialization.trim(),
      experienceLabel: input.experienceLabel.trim(),
      skillsJson: input.skills,
      bio: input.bio.trim(),
      photoUrl: input.photoUrl.trim(),
      status: input.status.trim(),
      isPublished: input.isPublished
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed saving professional:", error);
    throw new Error("Unable to save professional profile.", { cause: error });
  }
}
async function deleteProfessionalRecord(id) {
  try {
    await db.delete(professionals).where(eq(professionals.id, id));
  } catch (error) {
    console.error("Failed deleting professional:", error);
    throw new Error("Unable to remove professional profile.", { cause: error });
  }
}
async function createReviewRecord(input) {
  try {
    const inserted = await db.insert(reviews).values({
      customerName: input.customerName.trim(),
      neighborhood: input.neighborhood.trim(),
      city: input.city.trim() || "Addis Ababa",
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      content: input.content.trim(),
      serviceCategory: input.serviceCategory.trim(),
      photoUrl: (input.photoUrl || "").trim(),
      isVerified: input.isVerified,
      published: input.published
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed creating review:", error);
    throw new Error("Unable to save review.", { cause: error });
  }
}
async function deleteReviewRecord(id) {
  try {
    await db.delete(reviews).where(eq(reviews.id, id));
  } catch (error) {
    console.error("Failed deleting review:", error);
    throw new Error("Unable to delete review.", { cause: error });
  }
}
async function updateEnquiryAdmin(id, payload) {
  try {
    const updated = await db.update(enquiries).set({
      status: payload.status.trim(),
      assignedProfessionalName: payload.assignedProfessionalName.trim()
    }).where(eq(enquiries.id, id)).returning();
    return updated[0];
  } catch (error) {
    console.error("Failed updating enquiry:", error);
    throw new Error("Unable to update enquiry status.", { cause: error });
  }
}
async function createCustomerQuotationAdmin(input) {
  try {
    const totalEtb = input.lineItems.reduce((sum, item) => sum + Math.max(0, Math.round(item.amountEtb)), 0);
    const ref = `QUO-${Date.now().toString().slice(-6)}`;
    const inserted = await db.insert(quotations).values({
      userId: input.userId,
      referenceCode: ref,
      title: input.title.trim(),
      scopeSummary: input.scopeSummary.trim(),
      lineItemsJson: input.lineItems,
      totalEtb,
      status: "Pending Review"
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed creating quotation:", error);
    throw new Error("Unable to create quotation.", { cause: error });
  }
}
async function verifyPaymentAdmin(paymentId, decision, adminNote) {
  try {
    const existing = await db.select().from(paymentSubmissions).where(eq(paymentSubmissions.id, paymentId)).limit(1);
    if (!existing[0]) return null;
    const updatedPayment = await db.update(paymentSubmissions).set({
      verificationStatus: decision,
      adminNote: adminNote.trim().slice(0, 400),
      verifiedAt: /* @__PURE__ */ new Date()
    }).where(eq(paymentSubmissions.id, paymentId)).returning();
    const invoiceRows = await db.select().from(invoices).where(eq(invoices.id, existing[0].invoiceId)).limit(1);
    if (invoiceRows[0]) {
      const verifiedPayments = await db.select().from(paymentSubmissions).where(
        and(
          eq(paymentSubmissions.invoiceId, invoiceRows[0].id),
          eq(paymentSubmissions.verificationStatus, "Verified")
        )
      );
      const totalVerified = verifiedPayments.reduce((sum, p) => sum + p.amountEtb, 0);
      const net = Math.max(0, totalVerified - invoiceRows[0].refundedEtb);
      const nextStatus = net >= invoiceRows[0].amountEtb ? "Paid" : net > 0 ? "Partially Paid" : "Unpaid";
      await db.update(invoices).set({
        paidVerifiedEtb: totalVerified,
        status: nextStatus
      }).where(eq(invoices.id, invoiceRows[0].id));
    }
    return updatedPayment[0];
  } catch (error) {
    console.error("Failed verifying payment:", error);
    throw new Error("Unable to verify payment.", { cause: error });
  }
}

// src/lib/firebase-admin.ts
import { initializeApp, getApps, getApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

// firebase-applet-config.json
var firebase_applet_config_default = {
  projectId: "civic-granite-c8spf",
  appId: "1:71974395676:web:d555205b2e285fec37e4d9",
  apiKey: "AIzaSyC-EVnhVjB4KlwP1xu-5IEr5tTwK2CyHWw",
  authDomain: "civic-granite-c8spf.firebaseapp.com",
  storageBucket: "civic-granite-c8spf.firebasestorage.app",
  messagingSenderId: "71974395676",
  measurementId: "",
  oAuthClientId: "71974395676-9t0pjekij4udivqhm4b1sthipdl7l7fb.apps.googleusercontent.com",
  recaptchaSiteKey: ""
};

// src/lib/firebase-admin.ts
var adminApp = getApps().length ? getApp() : initializeApp({
  projectId: firebase_applet_config_default.projectId
});
var adminAuth = getAuth(adminApp);

// src/middleware/auth.ts
var requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized: Missing token" });
    return;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    res.status(401).json({ error: "Unauthorized: Empty token" });
    return;
  }
  try {
    req.user = await adminAuth.verifyIdToken(token);
    next();
    return;
  } catch (error) {
    console.error("Error verifying Firebase ID token:", error);
    res.status(401).json({ error: "Unauthorized: Invalid token" });
    return;
  }
};
var optionalAuth = async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();
    if (token) {
      try {
        req.user = await adminAuth.verifyIdToken(token);
      } catch {
      }
    }
  }
  next();
};

// src/utils/rateLimit.ts
function createRateLimiter(options) {
  const { windowMs, maxRequests } = options;
  const buckets = /* @__PURE__ */ new Map();
  const prune = (now) => {
    for (const [key, entry] of buckets.entries()) {
      if (now >= entry.resetAt) {
        buckets.delete(key);
      }
    }
  };
  const check = (key, now = Date.now()) => {
    if (buckets.size > 500) {
      prune(now);
    }
    const safeKey = key.trim() || "unknown";
    const existing = buckets.get(safeKey);
    if (!existing || now >= existing.resetAt) {
      buckets.set(safeKey, { count: 1, resetAt: now + windowMs });
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - 1),
        retryAfterSeconds: Math.ceil(windowMs / 1e3)
      };
    }
    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1e3))
      };
    }
    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - existing.count),
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1e3))
    };
  };
  return { check, prune, size: () => buckets.size };
}
function isHoneypotTriggered(value) {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  return Boolean(value);
}
function normalizeClientKey(ip, routeScope) {
  const cleaned = (ip || "unknown").trim().replace(/^::ffff:/i, "").toLowerCase();
  return `${routeScope}:${cleaned}`;
}

// src/lib/supabaseOps.ts
var NEIGHBORHOOD_TO_SUB_CITY = /* @__PURE__ */ new Map([
  ["bole", "Bole"],
  ["gerji", "Bole"],
  ["yeka", "Yeka"],
  ["lamberet", "Yeka"],
  ["kotebe", "Yeka"],
  ["megenagna", "Yeka"],
  ["cmc", "Yeka"],
  ["lemi kura", "Lemi Kura"],
  ["summit", "Lemi Kura"],
  ["ayat", "Lemi Kura"],
  ["nifas silk-lafto", "Nifas Silk-Lafto"],
  ["nifas silk", "Nifas Silk-Lafto"],
  ["old airport", "Nifas Silk-Lafto"],
  ["sarbet", "Nifas Silk-Lafto"],
  ["bisrate gabriel", "Nifas Silk-Lafto"],
  ["lebu", "Nifas Silk-Lafto"],
  ["kirkos", "Kirkos"],
  ["kazanchis", "Kirkos"],
  ["arada", "Arada"],
  ["piassa", "Arada"],
  ["lideta", "Lideta"],
  ["gulele", "Gulele"],
  ["kolfe keranio", "Kolfe Keranio"],
  ["addis ketema", "Addis Ketema"],
  ["akaky kaliti", "Akaky Kaliti"],
  ["akaki kality", "Akaky Kaliti"]
]);
var TIME_WINDOW_MAP = /* @__PURE__ */ new Map([
  ["Morning (8:30 AM \u2013 12:00 PM)", "08:30 AM - 12:00 PM"],
  ["Morning (8:30 AM - 12:00 PM)", "08:30 AM - 12:00 PM"],
  ["Afternoon (12:30 PM \u2013 4:30 PM)", "12:30 PM - 04:30 PM"],
  ["Afternoon (12:30 PM - 4:30 PM)", "12:30 PM - 04:30 PM"],
  ["Late Afternoon (4:30 PM \u2013 6:00 PM)", "04:30 PM - 06:00 PM"],
  ["Late Afternoon (4:30 PM - 6:00 PM)", "04:30 PM - 06:00 PM"]
]);
function readSupabaseOpsConfig(env = process.env) {
  const url = (env["SUPABASE_URL"] || "").trim().replace(/\/+$/, "");
  const serviceRoleKey = (env["SUPABASE_SERVICE_ROLE_KEY"] || "").trim();
  if (!url || !serviceRoleKey) return null;
  return {
    url,
    serviceRoleKey,
    notificationRole: (env["SUPABASE_NOTIFICATION_ROLE"] || "supervisor").trim() || "supervisor",
    sourceLabel: (env["SUPABASE_WORK_REQUEST_SOURCE"] || "Website Booking").trim() || "Website Booking"
  };
}
function validateSupabaseBaseUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("SUPABASE_URL is not a valid URL.");
  }
  if (parsed.protocol !== "https:") {
    throw new Error("SUPABASE_URL must use https://.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("SUPABASE_URL must not contain embedded credentials.");
  }
  return parsed.origin;
}
function mapUrgencyToSupabase(priority) {
  const normalized = (priority || "").trim().toLowerCase();
  if (normalized === "high" || normalized === "urgent" || normalized === "emergency" || normalized === "time-sensitive" || normalized === "time sensitive") {
    return "High";
  }
  if (normalized === "low" || normalized === "flexible") {
    return "Low";
  }
  return "Medium";
}
function mapSubCityToAddis(neighborhood) {
  const clean = (neighborhood || "").trim();
  if (!clean) return "Bole";
  const mapped = NEIGHBORHOOD_TO_SUB_CITY.get(clean.toLowerCase());
  return mapped || clean;
}
function mapPreferredDateToIso(preferredDate, now = /* @__PURE__ */ new Date()) {
  const raw = (preferredDate || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const parsed = /* @__PURE__ */ new Date(`${raw}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === raw) {
      return raw;
    }
  }
  const addisDate = new Date(now.getTime() + 3 * 60 * 60 * 1e3);
  return addisDate.toISOString().slice(0, 10);
}
function mapPreferredTimeToOps(preferredTime) {
  const raw = (preferredTime || "").trim();
  if (!raw) return "10:00 AM - 12:00 PM";
  const mapped = TIME_WINDOW_MAP.get(raw);
  if (mapped) return mapped;
  return raw.slice(0, 80);
}
function buildWorkRequestDescription(input) {
  const lines = [];
  if (input.referenceCode) {
    lines.push(`Website Ref: ${input.referenceCode}`);
  }
  if (input.serviceType && input.serviceType !== "individual") {
    lines.push(`Request Type: ${input.serviceType}`);
  }
  if (input.selectedServices.length > 0) {
    const serviceList = input.selectedServices.map((s) => s.problem ? `${s.categoryTitle} \u2014 ${s.problem}` : s.categoryTitle).join("; ");
    lines.push(`Selected Services: ${serviceList}`);
  }
  if (input.description.trim()) {
    lines.push(`Details: ${input.description.trim()}`);
  }
  const locationParts = [input.neighborhood, input.city].map((p) => (p || "").trim()).filter(Boolean);
  const propertyParts = [input.propertyType, input.propertySize].map((p) => (p || "").trim()).filter(Boolean);
  if (propertyParts.length > 0) {
    lines.push(`Property: ${propertyParts.join(", ")}`);
  }
  if (input.addressInstructions?.trim()) {
    lines.push(`Address / Landmark: ${input.addressInstructions.trim()}`);
  } else if (locationParts.length > 0) {
    lines.push(`Area: ${locationParts.join(", ")}`);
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
  return lines.join("\n").trim() || "Website booking request submitted.";
}
function buildCustomerPayload(input) {
  const normalizedPhone = normalizeEthiopianPhone(input.phone) || input.phone.trim();
  const city = (input.city || "Addis Ababa").trim();
  const neighborhood = (input.neighborhood || "Bole").trim();
  const address = (input.addressInstructions || "").trim() || `${neighborhood}, ${city}`;
  const noteParts = [input.propertyType, input.propertySize].map((v) => (v || "").trim()).filter(Boolean);
  return {
    full_name: input.customerName.trim().slice(0, 160),
    phone: normalizedPhone.slice(0, 32),
    whatsapp_phone: normalizedPhone.slice(0, 32),
    email: input.email?.trim() ? input.email.trim().slice(0, 160) : null,
    address: address.slice(0, 400),
    sub_city: mapSubCityToAddis(neighborhood).slice(0, 80),
    notes: noteParts.length > 0 ? `Property: ${noteParts.join(", ")} (via website)` : "Created via website booking form"
  };
}
function buildWorkRequestPayload(input, customerId, sourceLabel = "Website Booking", now = /* @__PURE__ */ new Date()) {
  const primaryCategory = input.selectedServices.map((s) => s.categoryTitle.trim()).filter(Boolean)[0] || "General Home Maintenance";
  return {
    customer_id: customerId,
    service_category: primaryCategory.slice(0, 120),
    description: buildWorkRequestDescription(input).slice(0, 4e3),
    urgency: mapUrgencyToSupabase(input.priority),
    preferred_date: mapPreferredDateToIso(input.preferredDate, now),
    preferred_time: mapPreferredTimeToOps(input.preferredTime),
    source: sourceLabel.slice(0, 60),
    status: "Call Registered"
  };
}
function buildHeaders(serviceRoleKey, extra) {
  return {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json",
    "Accept-Profile": "public",
    "Content-Profile": "public",
    ...extra
  };
}
async function parseJsonOrThrow(res, actionLabel) {
  const text2 = await res.text();
  if (!res.ok) {
    throw new Error(`Supabase ${actionLabel} failed with HTTP ${res.status}.`);
  }
  if (!text2) return null;
  try {
    return JSON.parse(text2);
  } catch {
    throw new Error(`Supabase ${actionLabel} returned invalid JSON.`);
  }
}
async function syncBookingToSupabase(input, config, fetchImpl = fetch, now = /* @__PURE__ */ new Date()) {
  const origin = validateSupabaseBaseUrl(config.url);
  const customerData = buildCustomerPayload(input);
  const strictNormalizedPhone = normalizeEthiopianPhone(input.phone);
  let customerId = "";
  let customerCode = "";
  let customerCreated = false;
  if (/^\+251[79]\d{8}$/.test(strictNormalizedPhone)) {
    const lookupUrl = new URL("/rest/v1/customers", origin);
    lookupUrl.searchParams.set("select", "id,customer_code");
    lookupUrl.searchParams.set("phone", `eq.${strictNormalizedPhone}`);
    lookupUrl.searchParams.set("limit", "1");
    const lookupRes = await fetchImpl(lookupUrl.toString(), {
      method: "GET",
      headers: buildHeaders(config.serviceRoleKey),
      signal: AbortSignal.timeout(1e4)
    });
    const existingRows = await parseJsonOrThrow(lookupRes, "customer lookup");
    if (Array.isArray(existingRows) && existingRows[0]?.id) {
      customerId = String(existingRows[0].id);
      customerCode = String(existingRows[0].customer_code || "");
    }
  }
  if (!customerId) {
    const createCustomerUrl = new URL("/rest/v1/customers", origin);
    const createCustomerRes = await fetchImpl(createCustomerUrl.toString(), {
      method: "POST",
      headers: buildHeaders(config.serviceRoleKey, { Prefer: "return=representation" }),
      body: JSON.stringify(customerData),
      signal: AbortSignal.timeout(1e4)
    });
    const insertedCustomers = await parseJsonOrThrow(
      createCustomerRes,
      "customer insert"
    );
    if (!Array.isArray(insertedCustomers) || !insertedCustomers[0]?.id) {
      throw new Error("Supabase customer insert did not return a customer ID.");
    }
    customerId = String(insertedCustomers[0].id);
    customerCode = String(insertedCustomers[0].customer_code || "");
    customerCreated = true;
  }
  const workRequestPayload = buildWorkRequestPayload(
    input,
    customerId,
    config.sourceLabel || "Website Booking",
    now
  );
  const createRequestUrl = new URL("/rest/v1/work_requests", origin);
  const createRequestRes = await fetchImpl(createRequestUrl.toString(), {
    method: "POST",
    headers: buildHeaders(config.serviceRoleKey, { Prefer: "return=representation" }),
    body: JSON.stringify(workRequestPayload),
    signal: AbortSignal.timeout(1e4)
  });
  const insertedRequests = await parseJsonOrThrow(
    createRequestRes,
    "work request insert"
  );
  if (!Array.isArray(insertedRequests) || !insertedRequests[0]?.id) {
    throw new Error("Supabase work request insert did not return a request ID.");
  }
  const workRequestId = String(insertedRequests[0].id);
  const requestCode = String(insertedRequests[0].request_code || input.referenceCode || workRequestId);
  let notificationCreated = false;
  try {
    const notifyUrl = new URL("/rest/v1/notifications", origin);
    const notifyRes = await fetchImpl(notifyUrl.toString(), {
      method: "POST",
      headers: buildHeaders(config.serviceRoleKey, { Prefer: "return=minimal" }),
      body: JSON.stringify({
        target_role: config.notificationRole || "supervisor",
        type: "NEW_WORK_REQUEST",
        title: `New Website Booking: ${requestCode}`,
        message: `${customerData.full_name} (${customerData.sub_city}) requested ${workRequestPayload.service_category} [${workRequestPayload.urgency}] for ${workRequestPayload.preferred_date}.`,
        related_id: workRequestId,
        read: false
      }),
      signal: AbortSignal.timeout(1e4)
    });
    notificationCreated = notifyRes.ok;
  } catch (err) {
    console.error("Supabase supervisor notification failed:", err instanceof Error ? err.message : err);
  }
  return {
    customerId,
    customerCode,
    workRequestId,
    requestCode,
    customerCreated,
    notificationCreated
  };
}

// server.ts
dotenv.config();
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
async function startServer() {
  const app = express();
  const PORT = Number(process.env["PORT"] || 3e3);
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "4mb" }));
  const resolveServerBaseUrl = (req) => process.env["SITE_URL"] || process.env["APP_URL"] || `${req.protocol}://${req.get("host") || "localhost:3000"}`;
  app.get("/robots.txt", (req, res) => {
    res.type("text/plain").send(buildRobotsTxt(resolveServerBaseUrl(req)));
  });
  app.get("/llms.txt", (req, res) => {
    res.type("text/plain; charset=utf-8").send(buildLlmsTxt(resolveServerBaseUrl(req)));
  });
  app.get("/sitemap.xml", (req, res) => {
    res.type("application/xml").send(buildSitemapXml(resolveServerBaseUrl(req), getAllPrerenderRoutes()));
  });
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "boldfix-handyman-service" });
  });
  app.get("/api/public/site-data", async (_req, res) => {
    if (!(process.env["SQL_HOST"] || "").trim()) {
      res.type("application/json").send(buildStaticSiteDataJson());
      return;
    }
    try {
      const data = await getPublicSiteData();
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load site data";
      res.status(500).json({ error: message });
    }
  });
  async function notifySubmission(payload) {
    let sent = false;
    const resendKey = (process.env["RESEND_API_KEY"] || "").trim();
    const notifyTo = (process.env["NOTIFY_EMAIL_TO"] || "").trim();
    const notifyFrom = (process.env["NOTIFY_EMAIL_FROM"] || "").trim();
    if (resendKey && notifyTo && notifyFrom) {
      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            from: notifyFrom,
            to: notifyTo.split(",").map((e) => e.trim()).filter(Boolean),
            subject: payload.subject,
            text: payload.summaryLines.join("\n")
          })
        });
        if (emailRes.ok) {
          sent = true;
        } else {
          console.error("Resend notification failed with status:", emailRes.status);
        }
      } catch (err) {
        console.error("Resend notification error:", err);
      }
    }
    const webhookUrl = (process.env["NOTIFICATION_WEBHOOK_URL"] || "").trim();
    if (webhookUrl) {
      try {
        const parsed = new URL(webhookUrl);
        if (parsed.protocol === "https:") {
          const hookRes = await fetch(parsed.toString(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: payload.type,
              subject: payload.subject,
              text: payload.summaryLines.join("\n"),
              createdAt: (/* @__PURE__ */ new Date()).toISOString()
            })
          });
          if (hookRes.ok) {
            sent = true;
          } else {
            console.error("Webhook notification failed with status:", hookRes.status);
          }
        }
      } catch (err) {
        console.error("Webhook notification error:", err);
      }
    }
    return sent;
  }
  const formRateLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1e3,
    maxRequests: 5
  });
  app.post("/api/enquiries", optionalAuth, async (req, res) => {
    try {
      const rate = formRateLimiter.check(normalizeClientKey(req.ip, "enquiries"));
      if (!rate.allowed) {
        res.setHeader("Retry-After", String(rate.retryAfterSeconds));
        res.status(429).json({
          error: "Too many booking requests from this connection. Please wait a few minutes or reach us on WhatsApp or by phone."
        });
        return;
      }
      const body = req.body ?? {};
      if (isHoneypotTriggered(body.website)) {
        res.status(400).json({ error: "Submission could not be accepted." });
        return;
      }
      const step1Errors = validateBookingStep1({
        customerName: String(body.customerName || ""),
        phone: String(body.phone || ""),
        email: String(body.email || ""),
        city: String(body.city || ""),
        neighborhood: String(body.neighborhood || ""),
        propertyType: String(body.propertyType || "")
      });
      const selectedServices = Array.isArray(body.selectedServices) ? body.selectedServices.map((s) => ({
        categorySlug: String(s["categorySlug"] || ""),
        categoryTitle: String(s["categoryTitle"] || ""),
        problem: String(s["problem"] || "")
      })) : [];
      const step2Errors = validateBookingStep2({
        selectedServices,
        description: String(body.description || "")
      });
      const allErrors = { ...step1Errors, ...step2Errors };
      if (Object.keys(allErrors).length > 0) {
        res.status(400).json({ error: "Please correct the highlighted fields.", fields: allErrors });
        return;
      }
      let dbUserId;
      if (req.user) {
        const dbUser = await getOrCreateUser(
          req.user.uid,
          req.user.email || "",
          String(body.customerName || req.user.name || "")
        );
        dbUserId = dbUser.id;
      }
      const normalizedPhone = normalizeEthiopianPhone(String(body.phone || ""));
      const photos = Array.isArray(body.photos) ? body.photos.filter((p) => typeof p === "string").slice(0, 4) : [];
      const bookingPayload = {
        userId: dbUserId,
        customerName: String(body.customerName || ""),
        phone: normalizedPhone || String(body.phone || ""),
        email: String(body.email || ""),
        city: String(body.city || "Addis Ababa"),
        neighborhood: String(body.neighborhood || ""),
        propertyType: String(body.propertyType || ""),
        propertySize: String(body.propertySize || ""),
        addressInstructions: String(body.addressInstructions || ""),
        serviceType: String(body.serviceType || "individual"),
        selectedServices,
        description: String(body.description || ""),
        priority: String(body.priority || "Standard"),
        preferredDate: String(body.preferredDate || ""),
        preferredTime: String(body.preferredTime || ""),
        notes: String(body.notes || ""),
        photos
      };
      const hasLocalDb = Boolean((process.env["SQL_HOST"] || "").trim());
      const supabaseConfig = readSupabaseOpsConfig();
      let created = null;
      let localDbError = null;
      if (hasLocalDb) {
        try {
          created = await createBookingEnquiry(bookingPayload);
        } catch (err) {
          localDbError = err;
          console.error(
            "Local DB booking save failed:",
            err instanceof Error ? err.message : err
          );
        }
      }
      let supabaseResult = null;
      let supabaseError = null;
      if (supabaseConfig) {
        try {
          supabaseResult = await syncBookingToSupabase(
            {
              referenceCode: created?.referenceCode,
              customerName: bookingPayload.customerName,
              phone: bookingPayload.phone,
              email: bookingPayload.email,
              city: bookingPayload.city,
              neighborhood: bookingPayload.neighborhood,
              propertyType: bookingPayload.propertyType,
              propertySize: bookingPayload.propertySize,
              addressInstructions: bookingPayload.addressInstructions,
              serviceType: bookingPayload.serviceType,
              selectedServices,
              description: bookingPayload.description,
              priority: bookingPayload.priority,
              preferredDate: bookingPayload.preferredDate,
              preferredTime: bookingPayload.preferredTime,
              notes: bookingPayload.notes,
              photoCount: photos.length
            },
            supabaseConfig
          );
        } catch (err) {
          supabaseError = err;
          console.error(
            "Supabase operations booking sync failed:",
            err instanceof Error ? err.message : err
          );
        }
      }
      if (!created && !supabaseResult) {
        if (supabaseError || localDbError) {
          res.status(502).json({
            error: "We could not register your booking right now. Please try again or reach us directly on WhatsApp or by phone."
          });
          return;
        }
        res.status(503).json({
          error: "Booking storage is not configured yet. Please reach us directly on WhatsApp or by phone."
        });
        return;
      }
      const finalReference = created?.referenceCode || supabaseResult.requestCode;
      const summaryLines = [
        `Reference: ${finalReference}`,
        ...supabaseResult ? [`Operations Request Code: ${supabaseResult.requestCode}`] : [],
        `Customer: ${bookingPayload.customerName}`,
        `Phone: ${bookingPayload.phone}`,
        `Email: ${bookingPayload.email || "Not provided"}`,
        `Area: ${bookingPayload.neighborhood}, ${bookingPayload.city}`,
        `Services: ${selectedServices.map((s) => s.categoryTitle).join(", ")}`,
        `Description: ${bookingPayload.description}`,
        `Preferred: ${bookingPayload.preferredDate || "Flexible"} (${bookingPayload.preferredTime || "Any"})`
      ];
      const notified = await notifySubmission({
        type: "booking",
        subject: `New Boldfix Booking Request: ${finalReference}`,
        summaryLines
      });
      res.status(201).json({
        enquiry: created || {
          referenceCode: supabaseResult.requestCode,
          customerName: bookingPayload.customerName,
          phone: bookingPayload.phone,
          email: bookingPayload.email,
          city: bookingPayload.city,
          neighborhood: bookingPayload.neighborhood,
          description: bookingPayload.description,
          priority: bookingPayload.priority,
          preferredDate: bookingPayload.preferredDate,
          preferredTime: bookingPayload.preferredTime,
          status: "Call Registered"
        },
        supabaseSynced: Boolean(supabaseResult),
        notified
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to submit booking request";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/contact", async (req, res) => {
    try {
      const rate = formRateLimiter.check(normalizeClientKey(req.ip, "contact"));
      if (!rate.allowed) {
        res.setHeader("Retry-After", String(rate.retryAfterSeconds));
        res.status(429).json({
          error: "Too many messages from this connection. Please wait a few minutes or reach us on WhatsApp or by phone."
        });
        return;
      }
      const body = req.body ?? {};
      if (isHoneypotTriggered(body.website)) {
        res.status(400).json({ error: "Submission could not be accepted." });
        return;
      }
      const name = String(body.name || "").trim();
      const phone = String(body.phone || "").trim();
      const email = String(body.email || "").trim();
      const subject = String(body.subject || "").trim();
      const message = String(body.message || "").trim();
      if (name.length < 2 || !isValidEthiopianPhone(phone) || message.length < 5) {
        res.status(400).json({
          error: "Please enter your name, a valid Ethiopian phone number (+251 / 09), and a message."
        });
        return;
      }
      const saved = await createContactSubmission({
        name,
        phone: normalizeEthiopianPhone(phone) || phone,
        email,
        subject: subject || "General Enquiry",
        message
      });
      const notified = await notifySubmission({
        type: "contact",
        subject: `New Boldfix Contact Message: ${saved.subject}`,
        summaryLines: [
          `Name: ${saved.name}`,
          `Phone: ${saved.phone}`,
          `Email: ${saved.email || "Not provided"}`,
          `Topic: ${saved.subject}`,
          `Message: ${saved.message}`
        ]
      });
      res.status(201).json({ contact: saved, notified });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to submit message";
      res.status(500).json({ error: message });
    }
  });
  app.get("/api/portal/me", requireAuth, async (req, res) => {
    try {
      const dbUser = await getOrCreateUser(
        req.user.uid,
        req.user.email || "",
        req.user.name || ""
      );
      const portalData = await getUserPortalData(dbUser.id);
      res.json({ user: dbUser, ...portalData });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load portal";
      res.status(500).json({ error: message });
    }
  });
  app.put("/api/portal/profile", requireAuth, async (req, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user.uid, req.user.email || "");
      const fullName = String(req.body?.fullName || "");
      const phone = String(req.body?.phone || "");
      const preferredLanguage = req.body?.preferredLanguage === "am" ? "am" : "en";
      if (phone && !isValidEthiopianPhone(phone)) {
        res.status(400).json({ error: "Please enter a valid Ethiopian phone number (+251 or 09/07)." });
        return;
      }
      const updated = await updateUserProfile(dbUser.id, {
        fullName,
        phone: phone ? normalizeEthiopianPhone(phone) : "",
        preferredLanguage
      });
      res.json({ user: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update profile";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/portal/properties", requireAuth, async (req, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user.uid, req.user.email || "");
      const body = req.body ?? {};
      if (!String(body.label || "").trim() || !String(body.neighborhood || "").trim()) {
        res.status(400).json({ error: "Property label and neighborhood are required." });
        return;
      }
      const created = await addUserProperty(dbUser.id, {
        label: String(body.label),
        city: String(body.city || "Addis Ababa"),
        neighborhood: String(body.neighborhood),
        propertyType: String(body.propertyType || "Apartment"),
        propertySize: String(body.propertySize || ""),
        addressInstructions: String(body.addressInstructions || "")
      });
      res.status(201).json({ property: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to add property";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/portal/tasks", requireAuth, async (req, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user.uid, req.user.email || "");
      const body = req.body ?? {};
      if (!String(body.title || "").trim()) {
        res.status(400).json({ error: "Task title is required." });
        return;
      }
      const photos = Array.isArray(body.photos) ? body.photos.filter((p) => typeof p === "string").slice(0, 4) : [];
      const created = await addUserTask(dbUser.id, {
        propertyId: body.propertyId ? Number(body.propertyId) : null,
        title: String(body.title),
        categorySlug: String(body.categorySlug || "general-maintenance"),
        description: String(body.description || ""),
        priority: String(body.priority || "Standard"),
        photos,
        scheduledVisitDate: String(body.scheduledVisitDate || ""),
        scheduledVisitWindow: String(body.scheduledVisitWindow || "")
      });
      res.status(201).json({ task: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to add task";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/portal/quotations/:id/respond", requireAuth, async (req, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user.uid, req.user.email || "");
      const id = Number(req.params["id"]);
      const decision = req.body?.decision === "Approved" ? "Approved" : "Declined";
      const customerNote = String(req.body?.customerNote || "");
      const updated = await respondUserQuotation(dbUser.id, id, decision, customerNote);
      if (!updated) {
        res.status(404).json({ error: "Quotation not found." });
        return;
      }
      res.json({ quotation: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update quotation";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/portal/payments", requireAuth, async (req, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user.uid, req.user.email || "");
      const body = req.body ?? {};
      const invoiceId = Number(body.invoiceId);
      const amountEtb = Number(body.amountEtb);
      const transactionRef = String(body.transactionRef || "").trim();
      const method = String(body.method || "Telebirr");
      if (!invoiceId || !amountEtb || amountEtb <= 0 || transactionRef.length < 3) {
        res.status(400).json({
          error: "Select an invoice, enter a valid ETB amount, and provide your transaction reference."
        });
        return;
      }
      const submission = await submitUserPaymentProof(dbUser.id, {
        invoiceId,
        method,
        amountEtb,
        transactionRef,
        receiptDataUrl: String(body.receiptDataUrl || ""),
        notes: String(body.notes || "")
      });
      if (!submission) {
        res.status(404).json({ error: "Invoice not found." });
        return;
      }
      res.status(201).json({ payment: submission });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to submit payment proof";
      res.status(500).json({ error: message });
    }
  });
  const requireAdmin = async (req, res, next) => {
    const email = req.user?.email || "";
    const dbUser = await getOrCreateUser(req.user.uid, email);
    if (dbUser.role !== "admin" && !isAdminEmail(email)) {
      res.status(403).json({ error: "Administrator privileges required." });
      return;
    }
    next();
  };
  app.get("/api/admin/overview", requireAuth, requireAdmin, async (_req, res) => {
    try {
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load admin overview";
      res.status(500).json({ error: message });
    }
  });
  app.put("/api/admin/config/:key", requireAuth, requireAdmin, async (req, res) => {
    try {
      const key = String(req.params["key"] || "");
      const allowedKeys = /* @__PURE__ */ new Set([
        "business",
        "service_areas",
        "membership_plans",
        "faqs",
        "project_showcases"
      ]);
      if (!allowedKeys.has(key)) {
        res.status(400).json({ error: "Unsupported configuration key." });
        return;
      }
      const saved = await setConfigByKey(key, req.body?.value);
      res.json({ config: saved });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save config";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/admin/professionals", requireAuth, requireAdmin, async (req, res) => {
    try {
      const body = req.body ?? {};
      if (!String(body.name || "").trim() || !String(body.specialization || "").trim()) {
        res.status(400).json({ error: "Name and specialization are required." });
        return;
      }
      const saved = await upsertProfessionalRecord({
        id: body.id ? Number(body.id) : void 0,
        name: String(body.name),
        roleTitle: String(body.roleTitle || "Home Maintenance Technician"),
        specialization: String(body.specialization),
        experienceLabel: String(body.experienceLabel || ""),
        skills: Array.isArray(body.skills) ? body.skills.map(String) : [],
        bio: String(body.bio || ""),
        photoUrl: String(body.photoUrl || ""),
        status: String(body.status || "Active"),
        isPublished: body.isPublished !== false
      });
      res.status(201).json({ professional: saved });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save technician";
      res.status(500).json({ error: message });
    }
  });
  app.delete("/api/admin/professionals/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
      await deleteProfessionalRecord(Number(req.params["id"]));
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to remove technician";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/admin/reviews", requireAuth, requireAdmin, async (req, res) => {
    try {
      const body = req.body ?? {};
      if (!String(body.customerName || "").trim() || !String(body.content || "").trim()) {
        res.status(400).json({ error: "Customer name and review content are required." });
        return;
      }
      const saved = await createReviewRecord({
        customerName: String(body.customerName),
        neighborhood: String(body.neighborhood || "Bole"),
        city: String(body.city || "Addis Ababa"),
        rating: Number(body.rating || 5),
        content: String(body.content),
        serviceCategory: String(body.serviceCategory || "General Home Maintenance"),
        photoUrl: String(body.photoUrl || ""),
        isVerified: body.isVerified !== false,
        published: body.published !== false
      });
      res.status(201).json({ review: saved });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save review";
      res.status(500).json({ error: message });
    }
  });
  app.delete("/api/admin/reviews/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
      await deleteReviewRecord(Number(req.params["id"]));
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to delete review";
      res.status(500).json({ error: message });
    }
  });
  app.put("/api/admin/enquiries/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
      const updated = await updateEnquiryAdmin(Number(req.params["id"]), {
        status: String(req.body?.status || "Reviewing"),
        assignedProfessionalName: String(req.body?.assignedProfessionalName || "")
      });
      res.json({ enquiry: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update enquiry";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/admin/quotations", requireAuth, requireAdmin, async (req, res) => {
    try {
      const body = req.body ?? {};
      const userId = Number(body.userId);
      const title = String(body.title || "").trim();
      const scopeSummary = String(body.scopeSummary || "").trim();
      const lineItems = Array.isArray(body.lineItems) ? body.lineItems.map((i) => ({
        label: String(i["label"] || ""),
        amountEtb: Number(i["amountEtb"] || 0)
      })) : [];
      if (!userId || !title || lineItems.length === 0) {
        res.status(400).json({ error: "Customer ID, title, and line items are required." });
        return;
      }
      const created = await createCustomerQuotationAdmin({
        userId,
        title,
        scopeSummary,
        lineItems
      });
      res.status(201).json({ quotation: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to create quotation";
      res.status(500).json({ error: message });
    }
  });
  app.post("/api/admin/payments/:id/verify", requireAuth, requireAdmin, async (req, res) => {
    try {
      const decision = req.body?.decision === "Verified" ? "Verified" : "Rejected";
      const updated = await verifyPaymentAdmin(
        Number(req.params["id"]),
        decision,
        String(req.body?.adminNote || "")
      );
      if (!updated) {
        res.status(404).json({ error: "Payment submission not found." });
        return;
      }
      res.json({ payment: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to verify payment";
      res.status(500).json({ error: message });
    }
  });
  if (process.env["NODE_ENV"] !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const localDistDir = path.resolve(__dirname, "dist");
    const siblingHttpdocsDir = path.resolve(__dirname, "../httpdocs");
    const distDir = (process.env["STATIC_DIR"] || "").trim() ? path.resolve(process.env["STATIC_DIR"]) : fs.existsSync(localDistDir) ? localDistDir : siblingHttpdocsDir;
    app.use(express.static(distDir));
    app.get("*", (req, res) => {
      const reqPath = req.path.replace(/\/+$/, "") || "/";
      if (reqPath.startsWith("/api/")) {
        res.status(404).json({ error: "API endpoint not found." });
        return;
      }
      const isAppRoute = /^\/(login|register|portal|admin)(\/|$)/.test(reqPath);
      if (isAppRoute) {
        const fallback = path.join(distDir, "200.html");
        res.sendFile(
          fs.existsSync(fallback) ? fallback : path.join(distDir, "index.html")
        );
        return;
      }
      const notFoundPath = path.join(distDir, "404.html");
      if (fs.existsSync(notFoundPath)) {
        res.status(404).sendFile(notFoundPath);
      } else {
        res.status(404).send("Page not found");
      }
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Boldfix server listening on http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start Boldfix server:", err);
  process.exit(1);
});
