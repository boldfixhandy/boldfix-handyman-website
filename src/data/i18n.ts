export type LanguageCode = 'en' | 'am';

export interface SiteTranslations {
  nav: {
    services: string;
    howItWorks: string;
    membership: string;
    professionals: string;
    reviews: string;
    about: string;
    serviceAreas: string;
    faqs: string;
    contact: string;
    login: string;
    portal: string;
    bookService: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    viewAllCategories: string;
    openMenu: string;
    closeMenu: string;
    languageToggleLabel: string;
  };
  hero: {
    tagline: string;
    headline: string;
    supporting: string;
    areaLabel: string;
    coverageMap: string;
    cityLabel: string;
    neighborhoodLabel: string;
    areaPlaceholder: string;
    checkAvailability: string;
    requestVisit: string;
    joinWaitlist: string;
    primaryCta: string;
    secondaryCta: string;
    trustNote: string;
    quotesBillingEtb: string;
    publishedReviewsLabel: (count: number) => string;
  };
  sections: {
    differenceHeadline: string;
    howItWorksTitle: string;
    servicesTitle: string;
    professionalsTitle: string;
    membershipTitle: string;
    reviewsTitle: string;
    comparisonTitle: string;
    finalCtaHeadline: string;
    finalCtaSupport: string;
    finalCtaButton: string;
  };
  home: {
    trustStrip: Array<{ label: string; sub: string }>;
    differenceEyebrow: string;
    pillars: {
      p1Tag: string;
      p1Title: string;
      p1Body1: string;
      p1Body2: string;
      p2OverlayTop: string;
      p2OverlayItem: string;
      p2OverlayTag: string;
      p2OverlaySub: string;
      p2Tag: string;
      p2Title: string;
      p2Body1: string;
      p2Body2: string;
      p3Tag: string;
      p3Title: string;
      p3Body: string;
      p3Link: string;
    };
    howEyebrow: string;
    howSub: string;
    howSteps: Array<{ num: string; title: string; body: string }>;
    howSecondaryCta: string;
    servicesEyebrow: string;
    servicesSub: string;
    directBadge: string;
    partnerBadge: string;
    viewDetails: string;
    requestService: string;
    browseAll14: string;
    professionalsEyebrow: string;
    professionalsSub: string;
    professionalsLink: string;
    coreCapabilities: string;
    fallbackPros: Array<{
      key: string;
      name: string;
      subtitle: string;
      bio: string;
      skills: string[];
      photoUrl: string;
      status: string;
    }>;
    membershipEyebrow: string;
    membershipSub: string;
    visitsPerYear: (visits: number, hrs: number) => string;
    customCadence: string;
    enquireAbout: (planName: string) => string;
    comparePlansBtn: string;
    orSingleService: string;
    verifiedCustomer: string;
    googleRatingBadge: string;
    googleEmptyTitle: string;
    googleEmptyBody: string;
    visitReviewsPage: string;
    viewGoogleProfile: string;
    traditionalTitle: string;
    traditionalItems: string[];
    boldfixWayTitle: string;
    boldfixWayItems: string[];
    readyEyebrow: string;
    chatWhatsapp: string;
  };
  trustedClients: {
    eyebrow: string;
    title: string;
    subtitle: string;
    andManyMoreTitle: string;
    andManyMoreSub: string;
  };
  footer: {
    taglineDesc: string;
    whatsappCta: string;
    servicesCol: string;
    companyCol: string;
    accountCol: string;
    exploreAll: string;
    howItWorks: string;
    membershipPricing: string;
    professionals: string;
    reviews: string;
    about: string;
    serviceAreas: string;
    faqs: string;
    contact: string;
    bookService: string;
    portal: string;
    login: string;
    register: string;
    adminConsole: string;
    privacy: string;
    terms: string;
    currencyTimezone: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    sub: string;
    allTab: string;
    directTab: string;
    partnerTab: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyBody: string;
    resetBtn: string;
    directLabel: string;
    partnerLabel: string;
    viewDetails: string;
    requestService: string;
  };
  serviceDetail: {
    homeCrumb: string;
    servicesCrumb: string;
    requestCta: (title: string) => string;
    bookAssessment: string;
    scopeTitle: string;
    scopeDirectBody: string;
    scopePartnerBody: string;
    whatsIncluded: string;
    commonTasks: string;
    typicalSituations: string;
    howDelivered: string;
    faqsTitle: (title: string) => string;
    relatedCategories: string;
    backToAll: string;
  };
  howItWorksPage: {
    eyebrow: string;
    title: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    steps: Array<{ step: string; title: string; detail: string }>;
    optATag: string;
    optATitle: string;
    optABody: string;
    optABullets: string[];
    optBTag: string;
    optBTitle: string;
    optBBody: string;
    optBBullets: string[];
    bottomTitle: string;
    bottomSub: string;
    bottomBtn: string;
  };
  pricingPage: {
    eyebrow: string;
    title: string;
    sub: string;
    opt1Tag: string;
    opt1Title: string;
    opt1Body: string;
    opt1Btn: string;
    opt2Tag: string;
    opt2Title: string;
    opt2Body: string;
    opt2Btn: string;
    recTitle: string;
    recSub: string;
    propSizeLabel: string;
    propSizeOpts: Record<'studio_1br' | '2_3br' | '4br_villa' | 'commercial', string>;
    propTypeLabel: string;
    propTypeOpts: Record<'apartment' | 'townhouse' | 'villa' | 'office', string>;
    reqCountLabel: string;
    reqCountOpts: Array<{ value: number; label: string }>;
    freqLabel: string;
    freqOpts: Record<'one_time' | 'quarterly' | 'monthly' | 'biweekly', string>;
    careLabel: string;
    careOpts: Record<'essential' | 'balanced' | 'comprehensive', string>;
    recBadge: string;
    proceedWith: (name: string) => string;
    billingLabel: string;
    visitsLabel: (visits: number, hrs: number) => string;
    visitsConfigurable: string;
    includedLabor: string;
    termsExclusions: string;
    enquirePlan: (name: string) => string;
    comparisonTitle: string;
    featureCol: string;
    rows: {
      baseRate: string;
      scheduledVisits: string;
      visitDuration: string;
      priority: string;
      inspections: string;
      support: string;
      additionalWork: string;
      perYear: (v: number) => string;
      hours: (h: number) => string;
      configurable: string;
      included: string;
      optional: string;
    };
  };
  professionalsPage: {
    eyebrow: string;
    title: string;
    sub: string;
    policyEyebrow: string;
    policyTitle: string;
    policyBody: string;
    bookBtn: string;
    adminBtn: string;
    frameworkEyebrow: string;
    frameworkTitle: string;
    pillars: Array<{ title: string; body: string }>;
  };
  reviewsPage: {
    eyebrow: string;
    title: string;
    sub: string;
    googleRatingHeadline: string;
    googleRatingDetail: string;
    viewGoogleProfile: string;
    verifiedCustomer: string;
    emptyTitle: string;
    emptyBody: string;
    bookBtn: string;
    adminBtn: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    sub: string;
    cards: Array<{ title: string; body: string }>;
    ctaTitle: string;
    ctaSub: string;
    ctaBtn: string;
  };
  serviceAreasPage: {
    eyebrow: string;
    title: string;
    sub: string;
    checkTitle: string;
    cityLabel: string;
    activeStatus: string;
    plannedStatus: string;
    neighborhoodLabel: string;
    neighborhoodPlaceholder: string;
    bookNeighborhood: string;
    registerInterest: string;
    subCitySuffix: string;
    activeBook: string;
    scheduledBook: string;
    plannedCitiesTitle: string;
  };
  faqsPage: {
    eyebrow: string;
    title: string;
    searchPlaceholder: string;
    stillTitle: string;
    stillSub: string;
    contactBtn: string;
    bookBtn: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    sub: string;
    directChannels: string;
    whatsappBtn: string;
    gbpBtn: string;
    sentTitle: string;
    sentBody: (name: string) => string;
    sendAnother: string;
    formTitle: string;
    nameErr: string;
    phoneErr: string;
    msgErr: string;
    sendErr: string;
    netErr: string;
    fullNameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    topicLabel: string;
    defaultTopic: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    sendBtn: string;
  };
  bookPage: {
    eyebrow: string;
    title: string;
    sub: string;
    steps: string[];
    step1Title: string;
    fullName: string;
    phone: string;
    email: string;
    city: string;
    neighborhood: string;
    otherAddis: string;
    enterNeigh: string;
    propertyType: string;
    propertyTypes: Array<{ value: string; label: string }>;
    propertySize: string;
    propertySizePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    toStep2: string;
    step2Title: string;
    step2Sub: string;
    categoriesSelected: (count: number) => string;
    specificIssueTitle: string;
    specificIssuePlaceholder: (title: string) => string;
    describeLabel: string;
    describePlaceholder: string;
    priorityLabel: string;
    priorities: Array<{ value: string; label: string }>;
    preferredDate: string;
    preferredTime: string;
    timeSlots: Array<{ value: string; label: string }>;
    uploadPhotosLabel: string;
    addPhotos: string;
    photosHelp: string;
    notesLabel: string;
    notesPlaceholder: string;
    back: string;
    toStep3: string;
    step3Title: string;
    serviceTypes: Array<{ id: 'assessment' | 'individual' | 'membership' | 'project'; title: string; desc: string }>;
    whichPlan: string;
    reviewBtn: string;
    step4Title: string;
    customerProperty: string;
    scopeTiming: string;
    categoriesLabel: string;
    priorityDisplay: string;
    preferredSchedule: string;
    flexibleDate: string;
    taskDescription: string;
    photosAttached: (count: number) => string;
    submitting: string;
    submitBtn: string;
    refLabel: string;
    step5Title: string;
    step5Body: string;
    sendWhatsapp: string;
    callPhone: string;
    trackPortal: string;
    signinTrack: string;
    returnHome: string;
    photoErr: string;
    submitErrFallback: string;
    netErr: string;
  };
  authPage: {
    loginEyebrow: string;
    registerEyebrow: string;
    loginTitle: string;
    registerTitle: string;
    sub: string;
    connecting: string;
    continueGoogle: string;
    registerGoogle: string;
    bullets: string[];
    protectedLabel: string;
    toRegister: string;
    toLogin: string;
    popupClosedErr: string;
    genericErr: string;
  };
  legalPage: {
    privacyEyebrow: string;
    termsEyebrow: string;
    privacyTitle: string;
    termsTitle: string;
    privacyParagraphs: (companyName: string, email: string) => string[];
    termsParagraphs: string[];
  };
}

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  en: {
    nav: {
      services: 'Services',
      howItWorks: 'How It Works',
      membership: 'Membership',
      professionals: 'Our Professionals',
      reviews: 'Reviews',
      about: 'About Us',
      serviceAreas: 'Service Areas',
      faqs: 'FAQs',
      contact: 'Contact',
      login: 'Customer Login',
      portal: 'Customer Portal',
      bookService: 'Book a Service',
      categoriesTitle: 'Home & Property Categories',
      categoriesSubtitle: 'Direct Boldfix care + licensed partner coordination',
      viewAllCategories: 'View all 14 categories →',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageToggleLabel: 'Switch language to Amharic',
    },
    hero: {
      tagline: 'One Call. The Bold Fix. · Addis Ababa, Ethiopia',
      headline: 'One trusted partner. A better-kept home.',
      supporting:
        "From everyday repairs to the improvements you've been planning, Boldfix takes care of your home with reliable professionals, thoughtful service, and one simple place to manage it all.",
      areaLabel: 'Where is your home?',
      coverageMap: 'View coverage map',
      cityLabel: 'City',
      neighborhoodLabel: 'Neighborhood',
      areaPlaceholder: 'Area / Sub-city',
      checkAvailability: 'Check availability',
      requestVisit: 'Request visit →',
      joinWaitlist: 'Join waitlist →',
      primaryCta: 'Book a Free Home Assessment',
      secondaryCta: 'Explore Our Services',
      trustNote: 'Serving residential homes in Addis Ababa · Africa/Addis_Ababa time',
      quotesBillingEtb: 'Quotations & billing in Ethiopian Birr (ETB)',
      publishedReviewsLabel: (count) =>
        `${count} verified homeowner ${count === 1 ? 'review' : 'reviews'} published`,
    },
    sections: {
      differenceHeadline: "We don't just fix things. We take care of your home.",
      howItWorksTitle: 'How Boldfix Works',
      servicesTitle: 'Everything your home needs, organized in one place.',
      professionalsTitle: 'The craftspeople caring for your home.',
      membershipTitle: 'Flexible service requests or structured home care plans.',
      reviewsTitle: 'Homeowner Stories & Google Reviews',
      comparisonTitle: 'Why households move beyond the old way.',
      finalCtaHeadline: "Let's make taking care of your home easier.",
      finalCtaSupport: "Tell us what your home needs. We'll help you plan the next step.",
      finalCtaButton: 'Book Your Free Home Assessment',
    },
    home: {
      trustStrip: [
        { label: 'Skilled professionals', sub: 'Vetted & supervised' },
        { label: 'Organized management', sub: 'One shared home record' },
        { label: 'Transparent quotations', sub: 'Clear ETB approvals' },
        { label: 'Dedicated support', sub: 'Portal & WhatsApp' },
        { label: 'Quality-focused craft', sub: 'Follow-up after visits' },
      ],
      differenceEyebrow: 'The Boldfix Standard',
      pillars: {
        p1Tag: '01 · One trusted partner',
        p1Title: "Your home is personal. You shouldn't start over every visit.",
        p1Body1:
          "Instead of calling a different unfamiliar freelancer for every leaky faucet or sticking door, Boldfix pairs your household with an assigned professional who learns your home's layout, materials, and preferences.",
        p1Body2:
          'From Bole and Lamberet residences to family compounds in Old Airport or CMC, your home gets consistent, respectful care.',
        p2OverlayTop: 'Added to home list',
        p2OverlayItem: 'Kitchen mixer valve & sink seal',
        p2OverlayTag: 'Quotation & Schedule',
        p2OverlaySub: 'Transparent ETB scope ready · Portal & WhatsApp updates',
        p2Tag: '02 · One organized experience',
        p2Title: 'Submit tasks, review ETB quotations, and follow progress in one place.',
        p2Body1:
          'Log repair items with photos through the website, WhatsApp, or your Customer Portal. Our coordination team reviews your list, prepares clear ETB quotations for your approval, and schedules visits around your household routine.',
        p2Body2:
          'Every request, quote, invoice, and completed job stays documented in your property history—ideal for busy families and diaspora homeowners alike.',
        p3Tag: '03 · One long-term relationship',
        p3Title: "Here for today's repair—and the upkeep that keeps your home at its best.",
        p3Body:
          'Whether you book a single visit when something breaks or choose a recurring Home Care plan for pre-Kiremt inspections and ongoing improvements, Boldfix adapts to what your home actually needs.',
        p3Link: 'See how our ongoing home care works',
      },
      howEyebrow: 'Getting started',
      howSub: 'Clear steps from your first message to completed work—with zero guesswork.',
      howSteps: [
        {
          num: '01',
          title: 'Tell Us What Your Home Needs',
          body: 'Share your maintenance list, room details, and optional photos through our website booking flow, WhatsApp, or Customer Portal.',
        },
        {
          num: '02',
          title: 'Receive Your Personalized Plan',
          body: 'Boldfix reviews your requirements, arranges an assessment where helpful, and provides a transparent ETB quotation or suitable Home Care plan.',
        },
        {
          num: '03',
          title: 'Meet Your Professional',
          body: 'A vetted technician matched to your scope is assigned and scheduled cleanly, with progress and completion logged in your portal.',
        },
      ],
      howSecondaryCta: 'Learn more about the process',
      servicesEyebrow: 'What We Handle',
      servicesSub:
        '14 residential and commercial maintenance categories—clearly distinguishing direct Boldfix handyman execution from licensed partner-coordinated trades.',
      directBadge: 'Direct Boldfix Service',
      partnerBadge: 'Specialist Partner Coordinated',
      viewDetails: 'View Details',
      requestService: 'Request Service',
      browseAll14: 'Browse all 14 service categories',
      professionalsEyebrow: 'Our Professionals',
      professionalsSub:
        'Every Boldfix technician is selected for practical trade skill, clear homeowner communication, and tidy workmanship—supervised through documented checklists and post-visit quality follow-up.',
      professionalsLink: 'Meet our professionals & vetting standards',
      coreCapabilities: 'Core capabilities',
      fallbackPros: [
        {
          key: 'carpentry-craft',
          name: 'Carpentry, Doors & Joinery',
          subtitle: 'Direct Boldfix Craft Discipline',
          bio: 'Focused on solid timber doors, lock alignment, custom shelving, cabinet hardware, and interior finish carpentry for Addis Ababa apartments and villas.',
          skills: ['Door planing & locks', 'Cabinet hinges', 'Custom shelving', 'Furniture assembly'],
          photoUrl: '/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg',
          status: 'Admin-published staff roster ready',
        },
        {
          key: 'electrical-smart',
          name: 'Electrical & Smart Home Care',
          subtitle: 'Direct Boldfix Craft Discipline',
          bio: 'Dedicated to clean light fixture mounting, grounded wall outlets, voltage protection checks, TV mounting, and residential smart-home installations.',
          skills: ['Lighting & pendants', 'Switches & sockets', 'TV & cord concealment', 'Smart locks & Wi-Fi'],
          photoUrl: '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
          status: 'Admin-published staff roster ready',
        },
        {
          key: 'painting-fitout',
          name: 'Painting, Wall Finishing & Office Fit-Out',
          subtitle: 'Residential & Commercial Teams',
          bio: 'Experienced interior painters and finishing specialists executing wall puttying, office repainting, fluted timber cladding, and tidy NGO and clinic upkeep.',
          skills: ['Wall puttying & sanding', 'Interior repainting', 'Fluted wood cladding', 'NGO & office care'],
          photoUrl: '/src/assets/images/office_painting_team_1797489565317.jpg',
          status: 'Admin-published staff roster ready',
        },
        {
          key: 'mounting-finish-craft',
          name: 'TV, Artwork & Curtain Installation',
          subtitle: 'Direct Boldfix Craft Discipline',
          bio: 'Precision masonry TV bracket mounting, heavy framed art hanging, ceiling curtain tracks, and protective-boot residential finishing care.',
          skills: ['Flat-screen TV mounting', 'Curtain tracks & blinds', 'Framed artwork hanging', 'Clean surface protection'],
          photoUrl: '/src/assets/images/framed_art_square.jpg',
          status: 'Admin-published staff roster ready',
        },
      ],
      membershipEyebrow: 'Individual Services & Home Care Plans',
      membershipSub:
        'Book a single repair whenever you need one, or choose a recurring Home Care plan configured in Ethiopian Birr (ETB) for predictable year-round upkeep.',
      visitsPerYear: (visits, hrs) => `${visits} scheduled visits / year · ${hrs} hrs per visit`,
      customCadence: 'Visit cadence configured per property',
      enquireAbout: (planName) => `Enquire about ${planName}`,
      comparePlansBtn: 'Compare plans & use Plan Recommender',
      orSingleService: 'Or request a single individual service →',
      verifiedCustomer: 'Verified Boldfix Customer',
      googleRatingBadge: '4.8 ★ Rated on Google Business Profile · Addis Ababa',
      googleEmptyTitle: 'Authentic customer quotes from Google & verified visits appear here.',
      googleEmptyBody:
        'We never invent fake reviews or star ratings. Verified quotes from our Google Business Profile and authorized homeowner visits in Addis Ababa are published here by our team.',
      visitReviewsPage: 'Visit Reviews & Project Showcase →',
      viewGoogleProfile: 'Read & Leave Reviews on Google Maps →',
      traditionalTitle: 'Traditional experience',
      traditionalItems: [
        'Searching for different technicians for every small repair',
        'Explaining the same house and problem repeatedly from scratch',
        'Unclear verbal quotations and surprise extras',
        'Difficult scheduling and missed follow-ups',
        'No documented history of what was repaired or replaced',
      ],
      boldfixWayTitle: 'The Boldfix experience',
      boldfixWayItems: [
        'One organized service provider for repairs, improvements & upkeep',
        'Documented customer requests with photos and clear scope notes',
        'Transparent ETB quotations approved before work proceeds',
        'Coordinated scheduling matched to your household availability',
        'Complete property service history, invoices & follow-up in your portal',
      ],
      readyEyebrow: 'Ready When You Are',
      chatWhatsapp: 'Chat on WhatsApp',
    },
    trustedClients: {
      eyebrow: 'Trusted Across Addis Ababa',
      title: 'Trusted by NGOs, clinics, offices & homeowners',
      subtitle:
        'Organizations, financial institutions, medical clinics, and households rely on Boldfix for organized maintenance and dependable repairs.',
      andManyMoreTitle: 'And many more',
      andManyMoreSub: 'Embassies, offices, clinics & residences across Ethiopia',
    },
    footer: {
      taglineDesc:
        'Organized residential repairs, preventive home care, and project coordination built for Ethiopian households.',
      whatsappCta: 'Message Boldfix on WhatsApp',
      servicesCol: 'Services',
      companyCol: 'Company',
      accountCol: 'Account & Care',
      exploreAll: 'Explore all 14 categories →',
      howItWorks: 'How It Works',
      membershipPricing: 'Membership & Pricing',
      professionals: 'Our Professionals',
      reviews: 'Customer Stories',
      about: 'About Boldfix',
      serviceAreas: 'Service Areas',
      faqs: 'FAQs',
      contact: 'Contact Us',
      bookService: 'Book a Service',
      portal: 'Customer Portal',
      login: 'Customer Login',
      register: 'Create Account',
      adminConsole: 'Admin Console',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      currencyTimezone: 'Currency: Ethiopian Birr (ETB) · Timezone: Africa/Addis_Ababa',
    },
    servicesPage: {
      eyebrow: 'Services Catalogue',
      title: '14 home & property care categories for Addis Ababa households.',
      sub: 'From routine plumbing and electrical fixes to custom carpentry, smart home setup, and coordinated property improvements. We clearly distinguish tasks performed directly by Boldfix technicians from specialized trades coordinated with vetted licensed partners.',
      allTab: 'All 14 Categories',
      directTab: 'Direct Boldfix Technicians',
      partnerTab: 'Specialist Partner Coordinated',
      searchPlaceholder: 'Search repairs or tasks...',
      emptyTitle: 'No matching categories found.',
      emptyBody: 'Try another keyword or request a custom home assessment for specialized work.',
      resetBtn: 'Reset filters',
      directLabel: 'Direct Boldfix Team',
      partnerLabel: 'Partner Coordinated',
      viewDetails: 'View Details',
      requestService: 'Request Service',
    },
    serviceDetail: {
      homeCrumb: 'Home',
      servicesCrumb: 'Services',
      requestCta: (title) => `Request ${title}`,
      bookAssessment: 'Book Free Assessment',
      scopeTitle: 'Execution Scope & Transparency',
      scopeDirectBody:
        'Standard residential tasks in this category are performed directly by Boldfix maintenance technicians. If inspection reveals structural, high-voltage, or municipal permit work, Boldfix coordinates vetted licensed specialist partners with your prior approval.',
      scopePartnerBody:
        'Projects in this category are coordinated end-to-end by Boldfix and executed with vetted specialist partners where licensed trade expertise or multi-trade scheduling is required.',
      whatsIncluded: 'What is included',
      commonTasks: 'Common Tasks',
      typicalSituations: 'Typical homeowner situations',
      howDelivered: 'How this service is delivered',
      faqsTitle: (title) => `Questions about ${title}`,
      relatedCategories: 'Related categories',
      backToAll: 'Back to all services',
    },
    howItWorksPage: {
      eyebrow: 'How Boldfix Works',
      title: 'One organized path from first task list to well-kept home.',
      sub: 'Whether you need a single urgent fix in Addis Ababa or want a long-term home care partner, Boldfix replaces guesswork with documented requests, transparent ETB quotations, and dependable execution.',
      primaryCta: 'Book a Free Home Assessment',
      secondaryCta: 'View Membership Plans',
      steps: [
        {
          step: '01',
          title: 'Tell Us What Your Home Needs',
          detail:
            'Share your tasks via our online booking funnel, Customer Portal, or WhatsApp. Attach photos, select one or multiple categories, and tell us your preferred schedule.',
        },
        {
          step: '02',
          title: 'Receive Your Personalized Plan',
          detail:
            'Our team reviews your list, arranges an assessment if needed, and sends an itemized ETB quotation or recommends an appropriate Home Care package.',
        },
        {
          step: '03',
          title: 'Meet Your Professional',
          detail:
            'Once approved, your assigned technician arrives prepared with the right tools, completes the checklist cleanly, and updates your property maintenance log.',
        },
      ],
      optATag: 'Option A · On-Demand',
      optATitle: 'Individual Service Requests',
      optABody:
        'Ideal when you have a specific repair, mounting task, or move-in checklist without committing to an annual plan.',
      optABullets: [
        'Combine multiple categories into a single organized visit',
        'Approve itemized ETB quotes before work begins',
      ],
      optBTag: 'Option B · Ongoing',
      optBTitle: 'Recurring Home Care Plans',
      optBBody:
        'Best for households, villas, and diaspora-owned residences that want regular scheduled visits, preventive inspections, and priority coordination.',
      optBBullets: [
        'Consistent assigned technician familiarity across the year',
        'Pre-Kiremt seasonal walkthroughs & portal progress history',
      ],
      bottomTitle: 'Have a specific property question?',
      bottomSub: 'Talk with our Addis Ababa coordination team before booking.',
      bottomBtn: 'Contact Boldfix',
    },
    pricingPage: {
      eyebrow: 'Membership & Pricing · Ethiopian Birr (ETB)',
      title: 'Choose one-time service requests or structured Home Care plans.',
      sub: 'Boldfix never forces a subscription. Request a single service visit with an upfront ETB quotation, or select a Home Care package configured for regular scheduled visits across Addis Ababa.',
      opt1Tag: 'Option 1 · Pay-As-You-Go',
      opt1Title: 'Individual Service Requests',
      opt1Body:
        'Book a one-off repair, installation, or Free Home Assessment. You receive an itemized ETB quotation in your portal before work begins.',
      opt1Btn: 'Request Individual Service',
      opt2Tag: 'Option 2 · Recurring Stewardship',
      opt2Title: 'Recurring Home Care Plans',
      opt2Body:
        'Bundle scheduled visits, preventive inspections, and priority scheduling under one editable ETB plan tailored to your property.',
      opt2Btn: 'Start with Free Home Assessment',
      recTitle: 'Find the right option for your home',
      recSub:
        'Answer five quick questions about your residence to see whether an individual booking or Home Care plan fits best.',
      propSizeLabel: 'Property Size',
      propSizeOpts: {
        studio_1br: 'Studio / 1-Bedroom',
        '2_3br': '2–3 Bedroom Home',
        '4br_villa': '4+ Bedroom Villa / Compound',
        commercial: 'Office / Commercial Space',
      },
      propTypeLabel: 'Property Type',
      propTypeOpts: {
        apartment: 'Apartment / Condominium',
        townhouse: 'Townhouse / Duplex',
        villa: 'Standalone Villa / Compound',
        office: 'Office / Clinic',
      },
      reqCountLabel: 'Maintenance Items on Your List',
      reqCountOpts: [
        { value: 1, label: '1–2 small fixes' },
        { value: 4, label: '3–7 mixed tasks' },
        { value: 10, label: '8+ ongoing tasks & projects' },
      ],
      freqLabel: 'Preferred Visit Frequency',
      freqOpts: {
        one_time: 'One-time / As needed',
        quarterly: 'Quarterly checkups',
        monthly: 'Monthly visits',
        biweekly: 'Twice a month',
      },
      careLabel: 'Care Preference',
      careOpts: {
        essential: 'Essential — keep costs lean for core repairs',
        balanced: 'Balanced — regular upkeep + seasonal preventive checks',
        comprehensive: 'Comprehensive — priority scheduling & compound care',
      },
      recBadge: 'Recommended Fit',
      proceedWith: (name) => `Proceed with ${name}`,
      billingLabel: 'Billing',
      visitsLabel: (visits, hrs) => `${visits} visits (${hrs} hrs each)`,
      visitsConfigurable: 'Visits configured per agreement',
      includedLabor: 'Included Labor & Care',
      termsExclusions: 'Terms & Exclusions',
      enquirePlan: (name) => `Enquire about ${name}`,
      comparisonTitle: 'Plan Comparison',
      featureCol: 'Feature',
      rows: {
        baseRate: 'Base Rate (ETB)',
        scheduledVisits: 'Scheduled Visits',
        visitDuration: 'Visit Duration',
        priority: 'Scheduling Priority',
        inspections: 'Maintenance Inspections',
        support: 'Support Channel',
        additionalWork: 'Additional Work Rates',
        perYear: (v) => `${v} / year`,
        hours: (h) => `${h} hours`,
        configurable: 'Configurable',
        included: 'Included',
        optional: 'Optional add-on',
      },
    },
    professionalsPage: {
      eyebrow: 'Our Professionals',
      title: 'Respecting the craft, and the people you welcome into your home.',
      sub: 'Inviting someone into your residence requires trust. Boldfix combines structured vetting, documented checklists, and supervisory oversight—and publishes only verified staff profiles approved by management.',
      policyEyebrow: 'Verified Roster Policy',
      policyTitle: 'Individual technician profiles are published only after verification.',
      policyBody:
        'Rather than displaying stock personas or invented biographies, Boldfix publishes real technician names, specializations, and verified experience directly from our internal administration roster once onboarded and authorized.',
      bookBtn: 'Book a Free Home Assessment',
      adminBtn: 'Add Staff Profiles in Admin →',
      frameworkEyebrow: 'Our Quality Framework',
      frameworkTitle: 'How Boldfix selects, prepares, and supervises field work.',
      pillars: [
        {
          title: '1. Practical Trade Screening',
          body: 'Candidates are evaluated on practical tool handling, multi-trade troubleshooting, and neat finishing habits suited to modern Ethiopian homes.',
        },
        {
          title: '2. Identification & Reference Verification',
          body: 'Government ID verification, residential reference checks, and clear conduct agreements are completed before residential dispatch.',
        },
        {
          title: '3. Documented Scope & Tool Readiness',
          body: 'Technicians review task photos and scope notes beforehand so they arrive with appropriate masonry anchors, protective mats, and supplies.',
        },
        {
          title: '4. Supervisory Follow-Up',
          body: 'Completed jobs are logged in your Customer Portal with post-visit check-ins so any follow-up adjustment is handled promptly.',
        },
      ],
    },
    reviewsPage: {
      eyebrow: 'Customer Stories & Project Results',
      title: 'Verified Google feedback and Addis Ababa project results.',
      sub: 'Every review displayed here comes directly from a verified Boldfix customer visit or our 4.8-star Google Business Profile—never generated placeholders.',
      googleRatingHeadline: '4.8 ★ Rating on Google Business Profile',
      googleRatingDetail: 'Boldfix Handyman Services · Wesen Road, Lamberet, Addis Ababa',
      viewGoogleProfile: 'View Google Business Profile',
      verifiedCustomer: 'Verified Customer',
      emptyTitle: 'Verified Google quotes appear here as our team publishes them.',
      emptyBody:
        'Boldfix strictly avoids invented star scores or fabricated reviews. Verified quotes imported from our Google Business Profile and authorized visits appear here with their neighborhood and category.',
      bookBtn: 'Book a Free Home Assessment',
      adminBtn: 'Publish Google & Verified Reviews in Admin →',
    },
    aboutPage: {
      eyebrow: 'About Boldfix',
      title: 'Your home deserves better care. We built Boldfix to organize it.',
      sub: 'Maintaining a home in Addis Ababa too often means chasing referrals, negotiating unclear prices, and waiting on unscheduled visits. Boldfix Handyman Services was created to give Ethiopian households one dependable, organized home-care partner.',
      cards: [
        {
          title: 'Built for Ethiopian homes',
          body: 'From masonry walls, timber doors, and rooftop water tanks to modern apartment fixtures, our service workflows are designed around local construction and climate realities.',
        },
        {
          title: 'Transparent ETB operations',
          body: 'Clear scope descriptions, written ETB quotations, and verifiable payment tracking via Telebirr, CBE Birr, and local bank transfer—ideal for residents and diaspora homeowners.',
        },
        {
          title: 'Accountability beyond one job',
          body: 'Every visit is logged to your property history so you never start from scratch when planning your next repair or seasonal checkup.',
        },
      ],
      ctaTitle: 'Ready to hand over your home to-do list?',
      ctaSub: 'Start with a Free Home Assessment or submit an individual service enquiry.',
      ctaBtn: 'Book a Free Home Assessment',
    },
    serviceAreasPage: {
      eyebrow: 'Service Coverage · Ethiopia',
      title: 'Serving Addis Ababa neighborhoods, structured to grow across Ethiopia.',
      sub: 'We organize technician routes by Addis Ababa sub-city so visits stay punctual and dependable. Check your neighborhood below or register interest for upcoming cities.',
      checkTitle: 'Check your location',
      cityLabel: 'City',
      activeStatus: 'Active',
      plannedStatus: 'Planned Expansion',
      neighborhoodLabel: 'Neighborhood',
      neighborhoodPlaceholder: 'e.g. Bole, Lamberet, Sarbet, CMC',
      bookNeighborhood: 'Book in this neighborhood',
      registerInterest: 'Register interest',
      subCitySuffix: 'Sub-city',
      activeBook: 'Active · Book',
      scheduledBook: 'Scheduled · Book',
      plannedCitiesTitle: 'Planned Ethiopian City Expansion',
    },
    faqsPage: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Clear answers before you book.',
      searchPlaceholder: 'Search questions...',
      stillTitle: 'Still have a question?',
      stillSub: 'Reach our Addis Ababa coordination desk or submit your home list directly.',
      contactBtn: 'Contact Us',
      bookBtn: 'Book a Service',
    },
    contactPage: {
      eyebrow: 'Contact Boldfix',
      title: 'Speak with our Addis Ababa team.',
      sub: 'Questions about an upcoming visit, commercial facility maintenance, or diaspora property support? Reach us directly below.',
      directChannels: 'Direct Channels',
      whatsappBtn: 'Message on WhatsApp',
      gbpBtn: 'View Google Business Profile',
      sentTitle: 'Message received',
      sentBody: (name) => `Thank you, ${name}. Our coordination team will reply via phone, WhatsApp, or email.`,
      sendAnother: 'Send another message',
      formTitle: 'Send a message',
      nameErr: 'Please enter your full name.',
      phoneErr: 'Please enter a valid Ethiopian mobile number (+251 9... or 09...).',
      msgErr: 'Please write a short message.',
      sendErr: 'Unable to send message right now.',
      netErr: 'Network error while sending message.',
      fullNameLabel: 'Full Name *',
      phoneLabel: 'Ethiopian Phone (+251) *',
      emailLabel: 'Email (optional)',
      topicLabel: 'Topic',
      defaultTopic: 'General Home Maintenance Enquiry',
      messageLabel: 'How can we help? *',
      messagePlaceholder: 'Tell us about your property, neighborhood, and question...',
      sending: 'Sending...',
      sendBtn: 'Send Message',
    },
    bookPage: {
      eyebrow: 'Book a Service or Free Home Assessment',
      title: 'Tell us what your home needs.',
      sub: 'No payment or obligation required to submit an enquiry. Our Addis Ababa team reviews your request and reaches out to confirm the next step.',
      steps: ['Property Info', 'Requirements', 'Service Type', 'Review Request', 'Submitted'],
      step1Title: 'Step 1 — Property Information',
      fullName: 'Full Name *',
      phone: 'Ethiopian Mobile Number (+251) *',
      email: 'Email Address (optional)',
      city: 'City *',
      neighborhood: 'Neighborhood / Sub-city *',
      otherAddis: 'Other Addis Ababa Neighborhood',
      enterNeigh: 'Enter neighborhood',
      propertyType: 'Property Type *',
      propertyTypes: [
        { value: 'Apartment', label: 'Apartment / Condominium' },
        { value: 'Standalone Villa', label: 'Standalone Villa / Compound' },
        { value: 'Townhouse / Duplex', label: 'Townhouse / Duplex' },
        { value: 'Office / Commercial', label: 'Office / Commercial Space' },
      ],
      propertySize: 'Property Size (optional)',
      propertySizePlaceholder: 'e.g. 3 bedrooms, 180 sqm',
      addressLabel: 'Address / Landmark Directions (optional)',
      addressPlaceholder: 'e.g. Near Wesen Road / Lamberet, gate code or floor number',
      toStep2: 'Continue to Service Requirements',
      step2Title: 'Step 2 — Select Services & Describe Tasks',
      step2Sub: 'Select one or multiple categories to bundle into a single organized request.',
      categoriesSelected: (count) => `Service Categories (${count} selected) *`,
      specificIssueTitle: 'Specific issue per selected category (optional)',
      specificIssuePlaceholder: (title) => `e.g. Specific ${title.toLowerCase()} item`,
      describeLabel: 'Describe what needs attention *',
      describePlaceholder:
        'Share details such as room locations, hardware status, or items you already purchased...',
      priorityLabel: 'Priority',
      priorities: [
        { value: 'Standard', label: 'Standard (Within scheduled route)' },
        { value: 'Time-Sensitive', label: 'Time-Sensitive (As soon as available)' },
        { value: 'Flexible', label: 'Flexible / Planning ahead' },
      ],
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time (EAT)',
      timeSlots: [
        { value: 'Morning (8:30 AM – 12:00 PM)', label: 'Morning (8:30 AM – 12:00 PM)' },
        { value: 'Afternoon (12:30 PM – 4:30 PM)', label: 'Afternoon (12:30 PM – 4:30 PM)' },
        { value: 'Late Afternoon (4:30 PM – 6:00 PM)', label: 'Late Afternoon (4:30 PM – 6:00 PM)' },
      ],
      uploadPhotosLabel: 'Upload Photos (optional, up to 4 images)',
      addPhotos: 'Add Task Photos',
      photosHelp: 'Photos help our coordinator estimate tools and parts accurately.',
      notesLabel: 'Additional Notes (optional)',
      notesPlaceholder: 'Any access hours, compound security rules, or preferred contact method',
      back: 'Back',
      toStep3: 'Continue to Service Type',
      step3Title: 'Step 3 — Choose How You Would Like to Proceed',
      serviceTypes: [
        {
          id: 'assessment',
          title: 'Free Home Assessment',
          desc: 'Have a Boldfix coordinator evaluate your property & task list before preparing your ETB plan.',
        },
        {
          id: 'individual',
          title: 'Individual Service Request',
          desc: 'One-time visit quotation for the specific repairs or installations you selected.',
        },
        {
          id: 'membership',
          title: 'Home Care Membership Enquiry',
          desc: 'Explore ongoing scheduled care under Essential, Complete, or Premium Home Care.',
        },
        {
          id: 'project',
          title: 'Larger Property Improvement Project',
          desc: 'Multi-day room refresh, home office buildout, or coordinated multi-trade upgrade.',
        },
      ],
      whichPlan: 'Which Home Care plan interests you?',
      reviewBtn: 'Review Request',
      step4Title: 'Step 4 — Review Your Request',
      customerProperty: 'Customer & Property',
      scopeTiming: 'Scope & Timing',
      categoriesLabel: 'Categories',
      priorityDisplay: 'Priority',
      preferredSchedule: 'Preferred schedule',
      flexibleDate: 'Flexible date',
      taskDescription: 'Task Description',
      photosAttached: (count) => `${count} photo(s) attached.`,
      submitting: 'Submitting...',
      submitBtn: 'Submit Request',
      refLabel: 'Reference',
      step5Title:
        'Your request has been received. Our team will contact you to discuss the next steps.',
      step5Body:
        'This submission is saved for coordinator review—no appointment time or ETB quotation is finalized until we confirm details with you directly.',
      sendWhatsapp: 'Send Reference via WhatsApp',
      callPhone: 'Call',
      trackPortal: 'Track this request in your Customer Portal →',
      signinTrack: 'Sign in to Customer Portal to track properties & quotations →',
      returnHome: 'Return to Homepage',
      photoErr: 'One or more selected photos could not be processed.',
      submitErrFallback: 'Unable to submit request. Please review your details.',
      netErr: 'Network error while submitting your request. Please try again.',
    },
    authPage: {
      loginEyebrow: 'Customer Login',
      registerEyebrow: 'Create Customer Account',
      loginTitle: 'Welcome back to Boldfix',
      registerTitle: 'Set up your Boldfix Home Portal',
      sub: 'Access your Ethiopian properties, maintenance task history, ETB quotations, technician assignments, and Telebirr / CBE Birr payment records in one secure place.',
      connecting: 'Connecting...',
      continueGoogle: 'Continue with Google',
      registerGoogle: 'Register with Google',
      bullets: [
        'Register one or multiple residences across Addis Ababa',
        'Review and approve itemized Ethiopian Birr (ETB) quotations',
        'Submit Telebirr, CBE Birr, or bank transfer references for verification',
      ],
      protectedLabel: 'Protected customer workspace',
      toRegister: 'New customer? Register →',
      toLogin: 'Already registered? Sign in →',
      popupClosedErr: 'Sign-in window was closed before completing.',
      genericErr: 'Unable to sign in right now. Please allow popups and try again.',
    },
    legalPage: {
      privacyEyebrow: 'Privacy Policy',
      termsEyebrow: 'Terms & Conditions',
      privacyTitle: 'Boldfix Privacy Policy',
      termsTitle: 'Boldfix Terms of Service',
      privacyParagraphs: (companyName, email) => [
        `${companyName} collects only the property, contact, task description, and payment reference information necessary to assess, schedule, quote, and complete home maintenance services in Ethiopia.`,
        'Uploaded task photographs and payment receipt proofs are accessible only to you in your Customer Portal and to authorized Boldfix coordinators handling your request.',
        `To update or remove your property details, contact us at ${email}.`,
      ],
      termsParagraphs: [
        'Submitting a service request or Free Home Assessment enquiry generates a reference record for coordinator review—no visit or quotation is binding until scope, ETB pricing, and schedule are confirmed with you.',
        'Direct handyman tasks are performed by Boldfix technicians. Specialized electrical, structural, or municipal-permitted works may be coordinated with vetted licensed specialist partners upon your written approval.',
        'All billing is denominated in Ethiopian Birr (ETB). Manual payments submitted via Telebirr, CBE Birr, or bank transfer are reconciled and marked Verified by Boldfix administration.',
      ],
    },
  },
  am: {
    nav: {
      services: 'አገልግሎቶች',
      howItWorks: 'እንዴት ይሰራል',
      membership: 'የቤት እንክብካቤ',
      professionals: 'ባለሙያዎቻችን',
      reviews: 'አስተያየቶች',
      about: 'ስለ እኛ',
      serviceAreas: 'የአገልግሎት ክልሎች',
      faqs: 'ተደጋጋሚ ጥያቄዎች',
      contact: 'ያግኙን',
      login: 'የደንበኛ መግቢያ',
      portal: 'የደንበኛ ፖርታል',
      bookService: 'አገልግሎት ይዘዙ',
      categoriesTitle: 'የቤት እና የንብረት አገልግሎቶች',
      categoriesSubtitle: 'ቀጥታ የቦልድፊክስ አገልግሎት + ከፈቃድ ካላቸው አጋሮች ጋር ቅንጅት',
      viewAllCategories: 'ሁሉንም 14 ዘርፎች ይመልከቱ →',
      openMenu: 'ማውጫውን ይክፈቱ',
      closeMenu: 'ማውጫውን ይዝጉ',
      languageToggleLabel: 'ቋንቋ ወደ እንግሊዝኛ ቀይር',
    },
    hero: {
      tagline: 'በአንድ ጥሪ። ቦልድፊክስ መፍትሄ። · አዲስ አበባ፣ ኢትዮጵያ',
      headline: 'አንድ የታመነ አጋር። በጥንቃቄ የተያዘ ቤት።',
      supporting:
        'ከዕለታዊ ጥገና እስከ አዳዲስ የቤት ማሻሻያ ፕሮጀክቶች፣ ቦልድፊክስ በታመኑ ባለሙያዎች፣ ግልጽ በሆነ አገልግሎት እና ሁሉንም በአንድ ቦታ ለማስተዳደር በሚያስችል አሰራር ቤትዎን ይንከባከባል።',
      areaLabel: 'ቤትዎ የት ይገኛል?',
      coverageMap: 'የሽፋን ካርታ ይመልከቱ',
      cityLabel: 'ከተማ',
      neighborhoodLabel: 'ሰፈር / አካባቢ',
      areaPlaceholder: 'ሰፈር / ክፍለ ከተማ',
      checkAvailability: 'አገልግሎት ያረጋግጡ',
      requestVisit: 'ቀጠሮ ይጠይቁ →',
      joinWaitlist: 'ወረፋ ይመዝገቡ →',
      primaryCta: 'ነጻ የቤት ግምገማ ይዘዙ',
      secondaryCta: 'አገልግሎቶችን ይመልከቱ',
      trustNote: 'በአዲስ አበባ መኖሪያ ቤቶችን እናገለግላለን · Africa/Addis_Ababa',
      quotesBillingEtb: 'የዋጋ ግምት እና ክፍያ በኢትዮጵያ ብር (ETB)',
      publishedReviewsLabel: (count) => `${count} የተረጋገጡ የደንበኞች አስተያየቶች ታትመዋል`,
    },
    sections: {
      differenceHeadline: 'ነገሮችን ብቻ አንጠግንም። ቤትዎን በሙሉ እንንከባከባለን።',
      howItWorksTitle: 'ቦልድፊክስ እንዴት ይሰራል',
      servicesTitle: 'ቤትዎ የሚፈልገው ሁሉ በአንድ ቦታ።',
      professionalsTitle: 'ቤትዎን የሚንከባከቡ ባለሙያዎች።',
      membershipTitle: 'ነጠላ ጥገና ወይም ቋሚ የቤት እንክብካቤ ፓኬጆች።',
      reviewsTitle: 'የደንበኞች ተሞክሮ እና የGoogle አስተያየቶች',
      comparisonTitle: 'ከተለመደው አሰራር ወደ ቦልድፊክስ ለምን?',
      finalCtaHeadline: 'የቤትዎን እንክብካቤ ቀላል እናድርገው።',
      finalCtaSupport: 'ቤትዎ ምን እንደሚያስፈልገው ይንገሩን። ቀጣዩን እርምጃ አብረን እናቅዳለን።',
      finalCtaButton: 'ነጻ የቤት ግምገማ ይዘዙ',
    },
    home: {
      trustStrip: [
        { label: 'ብቁ ባለሙያዎች', sub: 'የተመረጡ እና ክትትል የሚደረግላቸው' },
        { label: 'የተደራጀ አስተዳደር', sub: 'አንድ የቤት ጥገና መዝገብ' },
        { label: 'ግልጽ የዋጋ ግምት', sub: 'በኢትዮጵያ ብር (ETB) የሚጸድቅ' },
        { label: 'ቀጥታ ድጋፍ', sub: 'ፖርታል እና ዋትስአፕ' },
        { label: 'በጥራት ላይ ያተኮረ', sub: 'ከጉብኝት በኋላ ክትትል' },
      ],
      differenceEyebrow: 'የቦልድፊክስ ደረጃ',
      pillars: {
        p1Tag: '01 · አንድ የታመነ አጋር',
        p1Title: 'ቤትዎ የግል ቦታዎ ነው። በእያንዳንዱ ጉብኝት እንደ አዲስ መጀመር የለብዎትም።',
        p1Body1:
          'ለእያንዳንዱ የሚያንጠባጥብ ቧንቧ ወይም የተጣበቀ በር የማያውቁትን ሰው ከመጥራት ይልቅ፣ ቦልድፊክስ የቤትዎን አቀማመጥ እና ፍላጎት ከሚያውቅ የተመደበ ባለሙያ ጋር ያገናኝዎታል።',
        p1Body2:
          'በቦሌ እና ላምበረት ካሉ አፓርታማዎች እስከ ኦልድ ኤርፖርት እና ሲኤምሲ ግቢዎች ድረስ ቤትዎ ቋሚ እና አክብሮት የተሞላ እንክብካቤ ያገኛል።',
        p2OverlayTop: 'ወደ ቤት ዝርዝር ተጨምሯል',
        p2OverlayItem: 'የማዕድ ቤት ቧንቧ እና ሲንክ ጥገና',
        p2OverlayTag: 'የዋጋ ግምት እና ቀጠሮ',
        p2OverlaySub: 'ግልጽ የETB ዝርዝር ዝግጁ · ፖርታል እና ዋትስአፕ',
        p2Tag: '02 · አንድ የተደራጀ አሰራር',
        p2Title: 'ጥያቄዎችን ያስገቡ፣ የብር (ETB) ግምቶችን ያጽድቁ፣ ሂደቱን በአንድ ቦታ ይከታተሉ።',
        p2Body1:
          'የጥገና ዝርዝሮችን ከፎቶ ጋር በድረገጻችን፣ በዋትስአፕ ወይም በደንበኛ ፖርታል ይላኩ። አስተባባሪ ቡድናችን ዝርዝርዎን ገምግሞ ግልጽ የETB ግምት ያዘጋጃል፣ ከእርስዎ ጊዜ ጋር የሚስማማ ቀጠሮም ይይዛል።',
        p2Body2:
          'እያንዳንዱ ጥያቄ፣ ግምት፣ ደረሰኝ እና የተጠናቀቀ ስራ በንብረት ታሪክዎ ውስጥ ይቀመጣል — ለተጨናነቁ ቤተሰቦች እና በውጭ ለሚኖሩ (ዲያስፖራ) ባለቤቶች ምቹ ነው።',
        p3Tag: '03 · ዘላቂ የአጋርነት ግንኙነት',
        p3Title: 'ለዛሬው ጥገናም ሆነ ቤትዎን በጥሩ ሁኔታ ለመጠበቅ አብረንዎት ነን።',
        p3Body:
          'ለአንድ ጊዜ ጥገናም ሆነ ከክረምት በፊት ፍተሻ ለሚሰጥ ቋሚ የቤት እንክብካቤ ፓኬጅ ቢያስቡ፣ ቦልድፊክስ ከቤትዎ እውነተኛ ፍላጎት ጋር ይስማማል።',
        p3Link: 'ቋሚ የቤት እንክብካቤ እንዴት እንደሚሰራ ይመልከቱ',
      },
      howEyebrow: 'አጀማመር',
      howSub: 'ከመጀመሪያው መልዕክት እስከ ስራ መጠናቀቅ ድረስ ግልጽ ደረጃዎች።',
      howSteps: [
        {
          num: '01',
          title: 'ቤትዎ ምን እንደሚያስፈልገው ይንገሩን',
          body: 'የጥገና ዝርዝርዎን፣ የክፍሉን ሁኔታ እና ፎቶዎችን በድረገጹ፣ በዋትስአፕ ወይም በደንበኛ ፖርታል ያጋሩ።',
        },
        {
          num: '02',
          title: 'ለእርስዎ የተዘጋጀ እቅድ ይቀበሉ',
          body: 'ቦልድፊክስ ጥያቄዎን ገምግሞ፣ አስፈላጊ ከሆነ ነጻ ግምገማ አድርጎ ግልጽ የETB ዋጋ ወይም ተስማሚ የቤት እንክብካቤ ፓኬጅ ያቀርባል።',
        },
        {
          num: '03',
          title: 'ባለሙያዎን ያግኙ',
          body: 'ለስራዎ ተስማሚ የሆነ የተመረጠ ባለሙያ ተመድቦ በተያዘው ቀጠሮ ይመጣል፤ ሂደቱም በፖርታልዎ ይመዘገባል።',
        },
      ],
      howSecondaryCta: 'ስለ አሰራሩ የበለጠ ይወቁ',
      servicesEyebrow: 'የምንሰራቸው ስራዎች',
      servicesSub:
        '14 የመኖሪያ እና የንግድ ጥገና ዘርፎች — በቦልድፊክስ ባለሙያዎች በቀጥታ የሚሰሩትን እና ከልዩ አጋሮች ጋር የሚቀናጁትን በግልጽ ይለያል።',
      directBadge: 'ቀጥታ የቦልድፊክስ አገልግሎት',
      partnerBadge: 'ከልዩ አጋሮች ጋር የሚቀናጅ',
      viewDetails: 'ዝርዝር ይመልከቱ',
      requestService: 'አገልግሎት ይጠይቁ',
      browseAll14: 'ሁሉንም 14 የአገልግሎት ዘርፎች ይመልከቱ',
      professionalsEyebrow: 'ባለሙያዎቻችን',
      professionalsSub:
        'እያንዳንዱ የቦልድፊክስ ባለሙያ በተግባራዊ የእጅ ሙያ ብቃት፣ በመልካም ስነ-ምግባር እና በንጹህ ስራ የተመረጠ ሲሆን በተቆጣጣሪ ፍተሻ ይደገፋል።',
      professionalsLink: 'ባለሙያዎቻችንን እና የጥራት መስፈርታችንን ይወቁ',
      coreCapabilities: 'ዋና ሙያዎች',
      fallbackPros: [
        {
          key: 'carpentry-craft',
          name: 'የእንጨት ስራ፣ በሮች እና መገጣጠም',
          subtitle: 'ቀጥታ የቦልድፊክስ የሙያ ዘርፍ',
          bio: 'ለአዲስ አበባ አፓርታማዎች እና ቪላዎች በጠንካራ የእንጨት በሮች፣ ቁልፍ ማስተካከል፣ መደርደሪያ እና የካቢኔት ስራ ላይ ያተኮረ።',
          skills: ['በር እና ቁልፍ', 'የካቢኔት ማጠፊያ', 'ልዩ መደርደሪያ', 'የቤት ዕቃ መገጣጠም'],
          photoUrl: '/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg',
          status: 'የተረጋገጡ ባለሙያዎች በአስተዳደር ይታተማሉ',
        },
        {
          key: 'electrical-smart',
          name: 'የኤሌክትሪክ እና ዘመናዊ ቤት ጥገና',
          subtitle: 'ቀጥታ የቦልድፊክስ የሙያ ዘርፍ',
          bio: 'ንጹህ የመብራት ገጠማ፣ የግድግዳ ሶኬቶች፣ የቮልቴጅ መከላከያ፣ የቲቪ መስቀል እና ዘመናዊ የቤት መሳሪያዎች ገጠማ።',
          skills: ['መብራት እና ሻንደሊየር', 'ስዊች እና ሶኬት', 'ቲቪ እና ገመድ ሽፋን', 'ስማርት ቁልፍ እና ዋይፋይ'],
          photoUrl: '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
          status: 'የተረጋገጡ ባለሙያዎች በአስተዳደር ይታተማሉ',
        },
        {
          key: 'painting-fitout',
          name: 'ቀለም፣ የግድግዳ ስራ እና የቢሮ ማሻሻያ',
          subtitle: 'የመኖሪያ እና የቢሮ ቡድኖች',
          bio: 'የግድግዳ ፑቲ ልስን፣ የቢሮ ቀለም እድሳት፣ የእንጨት ፓነል ገጠማ እና ለድርጅቶችና ክሊኒኮች ንጹህ የጥገና ስራ የሚያከናውኑ ባለሙያዎች።',
          skills: ['ፑቲ እና ማለስለስ', 'የውስጥ ቀለም', 'የእንጨት ፓነል', 'የድርጅቶችና ቢሮ ጥገና'],
          photoUrl: '/src/assets/images/office_painting_team_1797489565317.jpg',
          status: 'የተረጋገጡ ባለሙያዎች በአስተዳደር ይታተማሉ',
        },
        {
          key: 'mounting-finish-craft',
          name: 'ቲቪ፣ ስዕል እና መጋረጃ ገጠማ',
          subtitle: 'ቀጥታ የቦልድፊክስ የሙያ ዘርፍ',
          bio: 'ጠንካራ የቲቪ ግድግዳ መስቀያዎች፣ ትላልቅ ስዕሎች፣ የጣሪያ መጋረጃ ሀዲዶች እና በንጽህና መሸፈኛ የሚሰራ የቤት ማጠናቀቂያ ስራ።',
          skills: ['ቲቪ በሚዛን መስቀል', 'የመጋረጃ ሀዲድ ገጠማ', 'ትላልቅ ስዕሎችን መስቀል', 'የቤት ንጽህና ጥበቃ'],
          photoUrl: '/src/assets/images/framed_art_square.jpg',
          status: 'የተረጋገጡ ባለሙያዎች በአስተዳደር ይታተማሉ',
        },
      ],
      membershipEyebrow: 'ነጠላ አገልግሎት እና የቤት እንክብካቤ ፓኬጆች',
      membershipSub:
        'በሚያስፈልግዎ ጊዜ ነጠላ ጥገና ይዘዙ ወይም ዓመቱን ሙሉ ለሚዘልቅ እንክብካቤ በኢትዮጵያ ብር (ETB) የተዘጋጀ ቋሚ ፓኬጅ ይምረጡ።',
      visitsPerYear: (visits, hrs) => `በዓመት ${visits} የተያዙ ጉብኝቶች · በእያንዳንዱ ${hrs} ሰዓት`,
      customCadence: 'የጉብኝት መርሐግብር እንደ ንብረቱ ይወሰናል',
      enquireAbout: (planName) => `ስለ ${planName} ይጠይቁ`,
      comparePlansBtn: 'ፓኬጆችን ያወዳድሩ እና ተስማሚውን ይምረጡ',
      orSingleService: 'ወይም አንድ ነጠላ አገልግሎት ይጠይቁ →',
      verifiedCustomer: 'የተረጋገጠ የቦልድፊክስ ደንበኛ',
      googleRatingBadge: 'በGoogle ቢዝነስ መገለጫ 4.8 ★ ደረጃ · አዲስ አበባ',
      googleEmptyTitle: 'ከGoogle እና ከተረጋገጡ ጉብኝቶች የተገኙ እውነተኛ አስተያየቶች እዚህ ይታያሉ።',
      googleEmptyBody:
        'የውሸት አስተያየቶችን ወይም ያልተረጋገጡ ደረጃዎችን ፈጽሞ አናትምም። ከGoogle መገለጫችን እና ከተረጋገጡ ደንበኞች የተገኙ ቃላት እዚህ ይታያሉ።',
      visitReviewsPage: 'የአስተያየቶች እና የፕሮጀክት ገጽን ይጎብኙ →',
      viewGoogleProfile: 'በGoogle Maps ላይ አስተያየቶችን ያንብቡ ወይም ይጻፉ →',
      traditionalTitle: 'የተለመደው አሰራር',
      traditionalItems: [
        'ለእያንዳንዱ ጥቃቅን ጥገና የተለያየ ባለሙያ መፈለግ',
        'የቤቱን ሁኔታ እና ችግር በየጊዜው እንደ አዲስ ማስረዳት',
        'ግልጽ ያልሆኑ የቃል ዋጋዎች እና ያልተጠበቁ ተጨማሪ ክፍያዎች',
        'ቀጠሮ መዛባት እና የክትትል እጥረት',
        'ምን እንደተጠገነ ወይም እንደተቀየረ የተመዘገበ ታሪክ አለመኖር',
      ],
      boldfixWayTitle: 'የቦልድፊክስ አሰራር',
      boldfixWayItems: [
        'ለጥገና፣ ለማሻሻያ እና ለቋሚ እንክብካቤ አንድ የተደራጀ አጋር',
        'በፎቶ እና በግልጽ መግለጫ የተመዘገቡ የደንበኞች ጥያቄዎች',
        'ስራ ከመጀመሩ በፊት የሚጸድቅ ግልጽ የኢትዮጵያ ብር (ETB) ዋጋ',
        'ከቤተሰብዎ ፕሮግራም ጋር የተቀናጀ ቀጠሮ',
        'ሙሉ የንብረት ጥገና ታሪክ፣ ደረሰኞች እና ክትትል በፖርታልዎ',
      ],
      readyEyebrow: 'ዝግጁ ሲሆኑ',
      chatWhatsapp: 'በዋትስአፕ ያናግሩን',
    },
    trustedClients: {
      eyebrow: 'በአዲስ አበባ የታመነ አጋር',
      title: 'በዓለም አቀፍ ድርጅቶች፣ ክሊኒኮች፣ ቢሮዎች እና ቤተሰቦች የታመነ',
      subtitle:
        'መንግስታዊ ያልሆኑ ድርጅቶች፣ የፋይናንስ ተቋማት፣ ልዩ ክሊኒኮች እና መኖሪያ ቤቶች ለተደራጀ ጥገና ቦልድፊክስን ይመርጣሉ።',
      andManyMoreTitle: 'እና ሌሎች በርካታ ደንበኞች',
      andManyMoreSub: 'ቢሮዎች፣ ክሊኒኮች እና መኖሪያ ቤቶች በመላው አዲስ አበባ',
    },
    footer: {
      taglineDesc: 'ለኢትዮጵያ መኖሪያ ቤቶች የተዘጋጀ የተደራጀ ጥገና፣ ቅድመ ጥንቃቄ እና የፕሮጀክት ክትትል።',
      whatsappCta: 'ቦልድፊክስን በዋትስአፕ ያናግሩ',
      servicesCol: 'አገልግሎቶች',
      companyCol: 'ኩባንያ',
      accountCol: 'መለያ እና እንክብካቤ',
      exploreAll: 'ሁሉንም 14 ዘርፎች ይመልከቱ →',
      howItWorks: 'እንዴት ይሰራል',
      membershipPricing: 'አባልነት እና ዋጋ',
      professionals: 'ባለሙያዎቻችን',
      reviews: 'የደንበኞች ተሞክሮ',
      about: 'ስለ ቦልድፊክስ',
      serviceAreas: 'የአገልግሎት ክልሎች',
      faqs: 'ተደጋጋሚ ጥያቄዎች',
      contact: 'ያግኙን',
      bookService: 'አገልግሎት ይዘዙ',
      portal: 'የደንበኛ ፖርታል',
      login: 'የደንበኛ መግቢያ',
      register: 'መለያ ይፍጠሩ',
      adminConsole: 'የአስተዳዳሪ ኮንሶል',
      privacy: 'የግላዊነት ፖሊሲ',
      terms: 'ውሎች እና ሁኔታዎች',
      currencyTimezone: 'ገንዘብ: የኢትዮጵያ ብር (ETB) · ሰዓት: Africa/Addis_Ababa',
    },
    servicesPage: {
      eyebrow: 'የአገልግሎቶች ዝርዝር',
      title: 'ለአዲስ አበባ ቤተሰቦች 14 የቤት እና የንብረት እንክብካቤ ዘርፎች።',
      sub: 'ከዕለታዊ የቧንቧ እና ኤሌክትሪክ ጥገና እስከ የእንጨት ስራ፣ ዘመናዊ ቤት እና የንብረት ማሻሻያ። በቦልድፊክስ ባለሙያዎች በቀጥታ የሚሰሩትን እና ከልዩ አጋሮች ጋር የሚቀናጁትን በግልጽ እንለያለን።',
      allTab: 'ሁሉም 14 ዘርፎች',
      directTab: 'ቀጥታ የቦልድፊክስ ባለሙያዎች',
      partnerTab: 'በልዩ አጋር የሚቀናጅ',
      searchPlaceholder: 'ጥገና ወይም ስራ ይፈልጉ...',
      emptyTitle: 'ተዛማጅ ዘርፎች አልተገኙም።',
      emptyBody: 'ሌላ ቃል ይሞክሩ ወይም ለልዩ ስራ ነጻ የቤት ግምገማ ይጠይቁ።',
      resetBtn: 'ማጣሪያውን ያጽዱ',
      directLabel: 'ቀጥታ የቦልድፊክስ ቡድን',
      partnerLabel: 'ከአጋር ጋር የሚቀናጅ',
      viewDetails: 'ዝርዝር ይመልከቱ',
      requestService: 'አገልግሎት ይጠይቁ',
    },
    serviceDetail: {
      homeCrumb: 'መነሻ',
      servicesCrumb: 'አገልግሎቶች',
      requestCta: (title) => `${title} ይጠይቁ`,
      bookAssessment: 'ነጻ ግምገማ ይዘዙ',
      scopeTitle: 'የስራ ወሰን እና ግልጽነት',
      scopeDirectBody:
        'በዚህ ዘርፍ ያሉ መደበኛ የመኖሪያ ቤት ስራዎች በቦልድፊክስ ባለሙያዎች በቀጥታ ይሰራሉ። የህንጻ መዋቅር፣ ከፍተኛ ቮልቴጅ ወይም የማዘጋጃ ቤት ፈቃድ የሚያስፈልጋቸው ከሆኑ በእርስዎ ፈቃድ ከልዩ አጋሮች ጋር እናቀናጃለን።',
      scopePartnerBody:
        'በዚህ ዘርፍ ያሉ ፕሮጀክቶች በቦልድፊክስ አስተባባሪነት ሙሉ በሙሉ ይመራሉ፤ የልዩ ባለሙያ ፈቃድ በሚያስፈልግበት ጊዜ ከተረጋገጡ አጋሮች ጋር ይሰራሉ።',
      whatsIncluded: 'ምን ይካተታል',
      commonTasks: 'የተለመዱ ስራዎች',
      typicalSituations: 'የተለመዱ የቤት ሁኔታዎች',
      howDelivered: 'ይህ አገልግሎት እንዴት ይሰጣል',
      faqsTitle: (title) => `ስለ ${title} ጥያቄዎች`,
      relatedCategories: 'ተዛማጅ ዘርፎች',
      backToAll: 'ወደ ሁሉም አገልግሎቶች ተመለስ',
    },
    howItWorksPage: {
      eyebrow: 'ቦልድፊክስ እንዴት ይሰራል',
      title: 'ከመጀመሪያው የስራ ዝርዝር እስከ በጥንቃቄ የተያዘ ቤት አንድ የተደራጀ መንገድ።',
      sub: 'በአዲስ አበባ አንድ አስቸኳይ ጥገና ቢፈልጉ ወይም የረጅም ጊዜ የቤት እንክብካቤ አጋር ቢሹ፣ ቦልድፊክስ ግልጽ በሆኑ ጥያቄዎች፣ በETB ግምቶች እና አስተማማኝ አፈጻጸም ያግዝዎታል።',
      primaryCta: 'ነጻ የቤት ግምገማ ይዘዙ',
      secondaryCta: 'የአባልነት ፓኬጆችን ይመልከቱ',
      steps: [
        {
          step: '01',
          title: 'ቤትዎ ምን እንደሚያስፈልገው ይንገሩን',
          detail: 'ስራዎችዎን በድረገጻችን፣ በደንበኛ ፖርታል ወይም በዋትስአፕ ያጋሩ። ፎቶዎችን ያያይዙ፣ አንድ ወይም ብዙ ዘርፎችን ይምረጡ፣ እና የሚመችዎትን ቀጠሮ ይግለጹ።',
        },
        {
          step: '02',
          title: 'ለእርስዎ የተዘጋጀ እቅድ ይቀበሉ',
          detail: 'ቡድናችን ዝርዝርዎን ይገመግማል፣ አስፈላጊ ከሆነ ግምገማ ያዘጋጃል፣ እና ዝርዝር የETB ዋጋ ወይም ተስማሚ የቤት እንክብካቤ ፓኬጅ ይልክልዎታል።',
        },
        {
          step: '03',
          title: 'ባለሙያዎን ያግኙ',
          detail: 'አንዴ ሲጸድቅ፣ የተመደበው ባለሙያ በተሟላ መሳሪያ ይመጣል፣ ስራውን በንጽህና ያጠናቅቃል፣ እና በንብረት መዝገብዎ ውስጥ ያስገባል።',
        },
      ],
      optATag: 'አማራጭ ሀ · በፍላጎት',
      optATitle: 'ነጠላ የአገልግሎት ጥያቄዎች',
      optABody: 'ዓመታዊ ፓኬጅ ሳይገቡ ለተወሰነ ጥገና፣ ሰቀላ ወይም የቤት መግቢያ ስራዎች ተስማሚ ነው።',
      optABullets: [
        'ብዙ ዘርፎችን በአንድ የተደራጀ ጉብኝት ያጣምሩ',
        'ስራ ከመጀመሩ በፊት ዝርዝር የETB ዋጋ ያጽድቁ',
      ],
      optBTag: 'አማራጭ ለ · ቋሚ',
      optBTitle: 'ቋሚ የቤት እንክብካቤ ፓኬጆች',
      optBBody: 'መደበኛ የታቀዱ ጉብኝቶችን፣ ቅድመ ጥንቃቄ ፍተሻዎችን እና ቅድሚያ ቀጠሮን ለሚፈልጉ ቤተሰቦች እና በውጭ ለሚኖሩ ባለቤቶች።',
      optBBullets: [
        'ዓመቱን ሙሉ ቤትዎን የሚያውቅ ቋሚ ባለሙያ',
        'ከክረምት በፊት ፍተሻዎች እና በፖርታል ሙሉ ታሪክ',
      ],
      bottomTitle: 'ስለ ንብረትዎ የተለየ ጥያቄ አለዎት?',
      bottomSub: 'ከማዘዝዎ በፊት ከአዲስ አበባ አስተባባሪ ቡድናችን ጋር ይነጋገሩ።',
      bottomBtn: 'ቦልድፊክስን ያግኙ',
    },
    pricingPage: {
      eyebrow: 'አባልነት እና ዋጋ · የኢትዮጵያ ብር (ETB)',
      title: 'የአንድ ጊዜ አገልግሎት ወይም የተደራጁ የቤት እንክብካቤ ፓኬጆችን ይምረጡ።',
      sub: 'ቦልድፊክስ በግዳጅ አባልነት አያስገባም። ግልጽ የETB ዋጋ ያለው ነጠላ ጥገና ይጠይቁ ወይም በአዲስ አበባ ለመደበኛ ጉብኝት የተዘጋጀ የቤት እንክብካቤ ፓኬጅ ይምረጡ።',
      opt1Tag: 'አማራጭ 1 · በየስራው ክፍያ',
      opt1Title: 'ነጠላ የአገልግሎት ጥያቄዎች',
      opt1Body: 'ለአንድ ጊዜ ጥገና፣ ገጠማ ወይም ነጻ የቤት ግምገማ ይዘዙ። ስራ ከመጀመሩ በፊት በፖርታልዎ ዝርዝር የETB ዋጋ ይደርስዎታል።',
      opt1Btn: 'ነጠላ አገልግሎት ይጠይቁ',
      opt2Tag: 'አማራጭ 2 · ቋሚ እንክብካቤ',
      opt2Title: 'ቋሚ የቤት እንክብካቤ ፓኬጆች',
      opt2Body: 'የተያዙ ጉብኝቶችን፣ ቅድመ ጥንቃቄ ፍተሻዎችን እና ቅድሚያ ቀጠሮን ለቤትዎ በሚስማማ የETB ፓኬጅ ያጣምሩ።',
      opt2Btn: 'በነጻ የቤት ግምገማ ይጀምሩ',
      recTitle: 'ለቤትዎ ተስማሚውን አማራጭ ያግኙ',
      recSub: 'ነጠላ ጥገና ወይም የቤት እንክብካቤ ፓኬጅ እንደሚሻል ለማየት አምስት አጭር ጥያቄዎችን ይመልሱ።',
      propSizeLabel: 'የቤት ስፋት',
      propSizeOpts: {
        studio_1br: 'ስቱዲዮ / ባለ 1 መኝታ',
        '2_3br': 'ባለ 2–3 መኝታ ቤት',
        '4br_villa': 'ባለ 4+ መኝታ ቪላ / ግቢ',
        commercial: 'ቢሮ / የንግድ ቦታ',
      },
      propTypeLabel: 'የንብረት አይነት',
      propTypeOpts: {
        apartment: 'አፓርታማ / ኮንዶሚኒየም',
        townhouse: 'ታውንሀውስ / ዱፕሌክስ',
        villa: 'ነጠላ ቪላ / ግቢ',
        office: 'ቢሮ / ክሊኒክ',
      },
      reqCountLabel: 'በዝርዝርዎ ያሉ የጥገና ስራዎች ብዛት',
      reqCountOpts: [
        { value: 1, label: '1–2 አነስተኛ ጥገናዎች' },
        { value: 4, label: '3–7 የተለያዩ ስራዎች' },
        { value: 10, label: '8+ ቀጣይ ስራዎች እና ፕሮጀክቶች' },
      ],
      freqLabel: 'የሚፈለግ የጉብኝት ድግግሞሽ',
      freqOpts: {
        one_time: 'አንድ ጊዜ / ሲያስፈልግ',
        quarterly: 'በየሶስት ወሩ ፍተሻ',
        monthly: 'ወርሃዊ ጉብኝቶች',
        biweekly: 'በወር ሁለት ጊዜ',
      },
      careLabel: 'የእንክብካቤ ምርጫ',
      careOpts: {
        essential: 'መሰረታዊ — ለዋና ጥገናዎች ወጪን መቆጠብ',
        balanced: 'ሚዛናዊ — መደበኛ ጥገና + ወቅታዊ ቅድመ ጥንቃቄ',
        comprehensive: 'ሙሉ — ቅድሚያ ቀጠሮ እና የግቢ እንክብካቤ',
      },
      recBadge: 'የተመከረ አማራጭ',
      proceedWith: (name) => `በ${name} ይቀጥሉ`,
      billingLabel: 'ክፍያ',
      visitsLabel: (visits, hrs) => `${visits} ጉብኝቶች (እያንዳንዱ ${hrs} ሰዓት)`,
      visitsConfigurable: 'ጉብኝቶች በስምምነት ይወሰናሉ',
      includedLabor: 'የተካተቱ ስራዎች እና እንክብካቤ',
      termsExclusions: 'ደንቦች እና ያልተካተቱ',
      enquirePlan: (name) => `ስለ ${name} ይጠይቁ`,
      comparisonTitle: 'የፓኬጆች ንጽጽር',
      featureCol: 'ዝርዝር',
      rows: {
        baseRate: 'መነሻ ዋጋ (ETB)',
        scheduledVisits: 'የታቀዱ ጉብኝቶች',
        visitDuration: 'የጉብኝት ቆይታ',
        priority: 'የቀጠሮ ቅድሚያ',
        inspections: 'የጥገና ፍተሻዎች',
        support: 'የድጋፍ መንገድ',
        additionalWork: 'ተጨማሪ የስራ ዋጋ',
        perYear: (v) => `${v} / ዓመት`,
        hours: (h) => `${h} ሰዓታት`,
        configurable: 'በስምምነት',
        included: 'ተካትቷል',
        optional: 'በፍላጎት የሚጨመር',
      },
    },
    professionalsPage: {
      eyebrow: 'ባለሙያዎቻችን',
      title: 'ሙያን እና ወደ ቤትዎ የሚጋብዟቸውን ሰዎች ማክበር።',
      sub: 'ወደ ቤትዎ ሰው መጋበዝ መተማመንን ይጠይቃል። ቦልድፊክስ የተደራጀ ምርመራ፣ የስራ መዝገብ እና የበላይ ክትትልን ያጣምራል፤ በአስተዳደር የተረጋገጡ የባለሙያ መገለጫዎችን ብቻ ያሳያል።',
      policyEyebrow: 'የተረጋገጡ ባለሙያዎች ፖሊሲ',
      policyTitle: 'የግል ባለሙያዎች መገለጫ የሚታተመው ከተረጋገጡ በኋላ ብቻ ነው።',
      policyBody:
        'የውሸት ስሞችን ወይም የተፈጠሩ ታሪኮችን ከማሳየት ይልቅ፣ ቦልድፊክስ የተረጋገጡ እውነተኛ የባለሙያ ስሞችን፣ ሙያዎችን እና ልምዶችን በቀጥታ ከውስጥ መዝገባችን ያትማል።',
      bookBtn: 'ነጻ የቤት ግምገማ ይዘዙ',
      adminBtn: 'በአስተዳዳሪ ኮንሶል ባለሙያዎችን ይጨምሩ →',
      frameworkEyebrow: 'የጥራት አሰራራችን',
      frameworkTitle: 'ቦልድፊክስ ባለሙያዎችን እንዴት ይመርጣል፣ ያዘጋጃል እና ይከታተላል።',
      pillars: [
        {
          title: '1. ተግባራዊ የሙያ ፍተሻ',
          body: 'እጩዎች ለዘመናዊ የኢትዮጵያ ቤቶች ተስማሚ በሆነ መሳሪያ አያያዝ፣ የብዙ ሙያ ጥገና እና ንጹህ አጨራረስ ይመዘናሉ።',
        },
        {
          title: '2. የመታወቂያ እና የዋስትና ማረጋገጫ',
          body: 'ወደ መኖሪያ ቤት ከመላካቸው በፊት የመንግስት መታወቂያ፣ የአድራሻ ማጣሪያ እና የስነ-ምግባር ስምምነት ይጠናቀቃል።',
        },
        {
          title: '3. የተመዘገበ የስራ ወሰን እና መሳሪያ ዝግጅት',
          body: 'ባለሙያዎች ፎቶዎችን እና ማስታወሻዎችን አስቀድመው በመመልከት በተገቢ ታሴሎዎች፣ መሸፈኛዎች እና መሳሪያዎች ይመጣሉ።',
        },
        {
          title: '4. የተቆጣጣሪ ክትትል',
          body: 'የተጠናቀቁ ስራዎች በደንበኛ ፖርታልዎ ይመዘገባሉ፤ ማንኛውም ማስተካከያ በፍጥነት እንዲታይ ከጉብኝት በኋላ ክትትል ይደረጋል።',
        },
      ],
    },
    reviewsPage: {
      eyebrow: 'የደንበኞች ተሞክሮ እና የፕሮጀክት ውጤቶች',
      title: 'የተረጋገጡ የGoogle አስተያየቶች እና የአዲስ አበባ የስራ ውጤቶች።',
      sub: 'እዚህ የሚታዩት ሁሉም አስተያየቶች በቀጥታ ከተረጋገጠ የቦልድፊክስ ጉብኝት ወይም 4.8 ኮከብ ካለው የGoogle ቢዝነስ መገለጫችን የተወሰዱ ናቸው።',
      googleRatingHeadline: 'በGoogle ቢዝነስ መገለጫ 4.8 ★ ደረጃ',
      googleRatingDetail: 'Boldfix Handyman Services · ወሰን መንገድ፣ ላምበረት፣ አዲስ አበባ',
      viewGoogleProfile: 'የGoogle ቢዝነስ መገለጫን ይመልከቱ',
      verifiedCustomer: 'የተረጋገጠ ደንበኛ',
      emptyTitle: 'የተረጋገጡ የGoogle አስተያየቶች ሲታተሙ እዚህ ይታያሉ።',
      emptyBody:
        'ቦልድፊክስ የተፈጠሩ ደረጃዎችን ወይም የውሸት አስተያየቶችን ፈጽሞ አያትምም። ከGoogle ቢዝነስ መገለጫችን የተገኙ እውነተኛ አስተያየቶች ከሰፈር እና የአገልግሎት ዘርፍ ጋር እዚህ ይታያሉ።',
      bookBtn: 'ነጻ የቤት ግምገማ ይዘዙ',
      adminBtn: 'በአስተዳዳሪ ኮንሶል የGoogle አስተያየቶችን ያትሙ →',
    },
    aboutPage: {
      eyebrow: 'ስለ ቦልድፊክስ',
      title: 'ቤትዎ የተሻለ እንክብካቤ ይገባዋል። ቦልድፊክስን ያደራጀነው ለዚህ ነው።',
      sub: 'በአዲስ አበባ ቤትን መጠበቅ ብዙ ጊዜ ሰው መለመን፣ ግልጽ ያልሆነ ዋጋ መደራደር እና ያልተከበረ ቀጠሮ መጠበቅ ማለት ሆኖ ቆይቷል። ቦልድፊክስ ለኢትዮጵያ ቤተሰቦች አንድ አስተማማኝ እና የተደራጀ አጋር ለመስጠት ተመስርቷል።',
      cards: [
        {
          title: 'ለኢትዮጵያ ቤቶች የተገነባ',
          body: 'ከብሎኬት ግድግዳ፣ ከእንጨት በር እና ከጣሪያ ውሃ ታንከር ጀምሮ እስከ ዘመናዊ አፓርታማ ድረስ አሰራራችን ከአካባቢው ሁኔታ ጋር የተጣጣመ ነው።',
        },
        {
          title: 'ግልጽ የኢትዮጵያ ብር (ETB) አሰራር',
          body: 'ግልጽ የስራ መግለጫዎች፣ በጽሑፍ የሚቀርብ የETB ግምት እና በቴሌብር፣ ሲቢኢ ብር ወይም ባንክ የሚረጋገጥ ክፍያ — ለነዋሪዎችም ለዲያስፖራም ምቹ።',
        },
        {
          title: 'ከአንድ ስራ ያለፈ ተጠያቂነት',
          body: 'እያንዳንዱ ጉብኝት በንብረት ታሪክዎ ውስጥ ስለሚመዘገብ ለቀጣይ ጥገና ከዜሮ አይጀምሩም።',
        },
      ],
      ctaTitle: 'የቤትዎን የጥገና ዝርዝር ለማስረከብ ዝግጁ ነዎት?',
      ctaSub: 'በነጻ የቤት ግምገማ ይጀምሩ ወይም ነጠላ የአገልግሎት ጥያቄ ያስገቡ።',
      ctaBtn: 'ነጻ የቤት ግምገማ ይዘዙ',
    },
    serviceAreasPage: {
      eyebrow: 'የአገልግሎት ሽፋን · ኢትዮጵያ',
      title: 'የአዲስ አበባ ሰፈሮችን እያገለገልን ወደ መላው ኢትዮጵያ ለማደግ የተዘጋጀን።',
      sub: 'ቀጠሮዎች በሰዓቱ እንዲከበሩ የባለሙያ መስመሮችን በአዲስ አበባ ክፍለ ከተሞች እናደራጃለን። ከታች ሰፈርዎን ያረጋግጡ።',
      checkTitle: 'አካባቢዎን ያረጋግጡ',
      cityLabel: 'ከተማ',
      activeStatus: 'ንቁ አገልግሎት',
      plannedStatus: 'ቀጣይ ማስፋፊያ',
      neighborhoodLabel: 'ሰፈር',
      neighborhoodPlaceholder: 'ምሳሌ: ቦሌ፣ ላምበረት፣ ሳርቤት፣ ሲኤምሲ',
      bookNeighborhood: 'በዚህ ሰፈር ይዘዙ',
      registerInterest: 'ፍላጎት ይመዝገቡ',
      subCitySuffix: 'ክፍለ ከተማ',
      activeBook: 'ንቁ · ይዘዙ',
      scheduledBook: 'በቀጠሮ · ይዘዙ',
      plannedCitiesTitle: 'ቀጣይ የኢትዮጵያ ከተሞች ማስፋፊያ',
    },
    faqsPage: {
      eyebrow: 'ተደጋጋሚ ጥያቄዎች',
      title: 'ከማዘዝዎ በፊት ግልጽ መልሶች።',
      searchPlaceholder: 'ጥያቄዎችን ይፈልጉ...',
      stillTitle: 'ተጨማሪ ጥያቄ አለዎት?',
      stillSub: 'የአዲስ አበባ አስተባባሪ ቡድናችንን ያግኙ ወይም ዝርዝርዎን በቀጥታ ያስገቡ።',
      contactBtn: 'ያግኙን',
      bookBtn: 'አገልግሎት ይዘዙ',
    },
    contactPage: {
      eyebrow: 'ቦልድፊክስን ያግኙ',
      title: 'ከአዲስ አበባ ቡድናችን ጋር ይነጋገሩ።',
      sub: 'ስለ ቀጣይ ጉብኝት፣ የንግድ ድርጅት ጥገና ወይም የዲያስፖራ ንብረት ድጋፍ ጥያቄ አለዎት? ከታች በቀጥታ ያግኙን።',
      directChannels: 'ቀጥታ መገናኛዎች',
      whatsappBtn: 'በዋትስአፕ መልዕክት ይላኩ',
      gbpBtn: 'የGoogle ቢዝነስ መገለጫን ይመልከቱ',
      sentTitle: 'መልዕክትዎ ደርሷል',
      sentBody: (name) => `እናመሰግናለን ${name}። አስተባባሪ ቡድናችን በስልክ፣ በዋትስአፕ ወይም በኢሜይል ይመልስልዎታል።`,
      sendAnother: 'ሌላ መልዕክት ይላኩ',
      formTitle: 'መልዕክት ይላኩ',
      nameErr: 'እባክዎ ሙሉ ስምዎን ያስገቡ።',
      phoneErr: 'እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር (+251 9... ወይም 09...) ያስገቡ።',
      msgErr: 'እባክዎ አጭር መልዕክት ይጻፉ።',
      sendErr: 'መልዕክቱን አሁን መላክ አልተቻለም።',
      netErr: 'መልዕክት በመላክ ላይ የኔትወርክ ችግር ተፈጥሯል።',
      fullNameLabel: 'ሙሉ ስም *',
      phoneLabel: 'የኢትዮጵያ ስልክ (+251) *',
      emailLabel: 'ኢሜይል (አማራጭ)',
      topicLabel: 'ርዕስ',
      defaultTopic: 'አጠቃላይ የቤት ጥገና ጥያቄ',
      messageLabel: 'እንዴት ልንረዳዎ እንችላለን? *',
      messagePlaceholder: 'ስለ ንብረትዎ፣ ሰፈርዎ እና ጥያቄዎ ይንገሩን...',
      sending: 'በመላክ ላይ...',
      sendBtn: 'መልዕክት ይላኩ',
    },
    bookPage: {
      eyebrow: 'አገልግሎት ወይም ነጻ የቤት ግምገማ ይዘዙ',
      title: 'ቤትዎ ምን እንደሚያስፈልገው ይንገሩን።',
      sub: 'ጥያቄ ለማስገባት ምንም ክፍያ አያስፈልግም። የአዲስ አበባ ቡድናችን ጥያቄዎን ተመልክቶ ቀጣዩን እርምጃ ለማረጋገጥ ያገኝዎታል።',
      steps: ['የንብረት መረጃ', 'ፍላጎቶች', 'የአገልግሎት አይነት', 'ክለሳ', 'ተልኳል'],
      step1Title: 'ደረጃ 1 — የንብረት መረጃ',
      fullName: 'ሙሉ ስም *',
      phone: 'የኢትዮጵያ ሞባይል ቁጥር (+251) *',
      email: 'ኢሜይል አድራሻ (አማራጭ)',
      city: 'ከተማ *',
      neighborhood: 'ሰፈር / ክፍለ ከተማ *',
      otherAddis: 'ሌላ የአዲስ አበባ ሰፈር',
      enterNeigh: 'ሰፈር ያስገቡ',
      propertyType: 'የንብረት አይነት *',
      propertyTypes: [
        { value: 'Apartment', label: 'አፓርታማ / ኮንዶሚኒየም' },
        { value: 'Standalone Villa', label: 'ነጠላ ቪላ / ግቢ' },
        { value: 'Townhouse / Duplex', label: 'ታውንሀውስ / ዱፕሌክስ' },
        { value: 'Office / Commercial', label: 'ቢሮ / የንግድ ቦታ' },
      ],
      propertySize: 'የቤት ስፋት (አማራጭ)',
      propertySizePlaceholder: 'ምሳሌ: 3 መኝታ ቤቶች፣ 180 ካሬ ሜትር',
      addressLabel: 'አድራሻ / የምልክት መግለጫ (አማራጭ)',
      addressPlaceholder: 'ምሳሌ: ወሰን መንገድ / ላምበረት አካባቢ፣ የፎቅ ቁጥር',
      toStep2: 'ወደ አገልግሎት ምርጫ ይቀጥሉ',
      step2Title: 'ደረጃ 2 — አገልግሎቶችን ይምረጡ እና ይግለጹ',
      step2Sub: 'በአንድ የተደራጀ ጥያቄ ውስጥ አንድ ወይም ብዙ ዘርፎችን መምረጥ ይችላሉ።',
      categoriesSelected: (count) => `የአገልግሎት ዘርፎች (${count} ተመርጠዋል) *`,
      specificIssueTitle: 'ለተመረጡት ዘርፎች የተለየ መግለጫ (አማራጭ)',
      specificIssuePlaceholder: (title) => `ምሳሌ: ስለ ${title} ዝርዝር`,
      describeLabel: 'መጠገን ያለበትን ነገር ይግለጹ *',
      describePlaceholder: 'የክፍሉን ሁኔታ፣ የእቃዎቹን መኖር ወይም ችግሩን በዝርዝር ይጻፉ...',
      priorityLabel: 'ቅድሚያ',
      priorities: [
        { value: 'Standard', label: 'መደበኛ (በታቀደ መርሐግብር)' },
        { value: 'Time-Sensitive', label: 'አስቸኳይ (በተቻለ ፍጥነት)' },
        { value: 'Flexible', label: 'ተለዋዋጭ / ቅድመ እቅድ' },
      ],
      preferredDate: 'የሚመረጥ ቀን',
      preferredTime: 'የሚመረጥ ሰዓት (EAT)',
      timeSlots: [
        { value: 'Morning (8:30 AM – 12:00 PM)', label: 'ጠዋት (2:30 – 6:00 ሰዓት)' },
        { value: 'Afternoon (12:30 PM – 4:30 PM)', label: 'ከሰዓት (6:30 – 10:30 ሰዓት)' },
        { value: 'Late Afternoon (4:30 PM – 6:00 PM)', label: 'ማምሻ (10:30 – 12:00 ሰዓት)' },
      ],
      uploadPhotosLabel: 'ፎቶዎችን ይጫኑ (አማራጭ፣ እስከ 4 ፎቶዎች)',
      addPhotos: 'የስራ ፎቶ ይጨምሩ',
      photosHelp: 'ፎቶዎች አስተባባሪያችን ትክክለኛ መሳሪያ እና እቃ እንዲገምት ያግዛሉ።',
      notesLabel: 'ተጨማሪ ማስታወሻዎች (አማራጭ)',
      notesPlaceholder: 'የግቢ መግቢያ ሰዓት ወይም የሚመርጡት የመገናኛ መንገድ',
      back: 'ተመለስ',
      toStep3: 'ወደ አገልግሎት አይነት ይቀጥሉ',
      step3Title: 'ደረጃ 3 — እንዴት መቀጠል እንደሚፈልጉ ይምረጡ',
      serviceTypes: [
        {
          id: 'assessment',
          title: 'ነጻ የቤት ግምገማ',
          desc: 'የቦልድፊክስ አስተባባሪ የETB እቅድ ከማዘጋጀቱ በፊት ቤትዎን እና ዝርዝርዎን እንዲገመግም ያድርጉ።',
        },
        {
          id: 'individual',
          title: 'ነጠላ የአገልግሎት ጥያቄ',
          desc: 'ለመረጡት ጥገና ወይም ገጠማ የአንድ ጊዜ ጉብኝት የዋጋ ግምት።',
        },
        {
          id: 'membership',
          title: 'የቤት እንክብካቤ አባልነት ጥያቄ',
          desc: 'በመሰረታዊ፣ ሙሉ ወይም ልዩ የቤት እንክብካቤ ፓኬጆች ቋሚ አገልግሎት ይጠይቁ።',
        },
        {
          id: 'project',
          title: 'ትልቅ የቤት ማሻሻያ ፕሮጀክት',
          desc: 'የብዙ ቀናት የክፍል እድሳት፣ የቤት ቢሮ ወይም የተቀናጀ ማሻሻያ።',
        },
      ],
      whichPlan: 'የትኛው የቤት እንክብካቤ ፓኬጅ ይስብዎታል?',
      reviewBtn: 'ጥያቄውን ይገምግሙ',
      step4Title: 'ደረጃ 4 — ጥያቄዎን ይገምግሙ',
      customerProperty: 'ደንበኛ እና ንብረት',
      scopeTiming: 'የስራ ወሰን እና ጊዜ',
      categoriesLabel: 'ዘርፎች',
      priorityDisplay: 'ቅድሚያ',
      preferredSchedule: 'የተመረጠ ቀጠሮ',
      flexibleDate: 'ተለዋዋጭ ቀን',
      taskDescription: 'የስራ መግለጫ',
      photosAttached: (count) => `${count} ፎቶ(ዎች) ተያይዘዋል።`,
      submitting: 'በመላክ ላይ...',
      submitBtn: 'ጥያቄውን ይላኩ',
      refLabel: 'ማጣቀሻ ቁጥር',
      step5Title: 'ጥያቄዎ ደርሷል። ቀጣዩን እርምጃ ለመወያየት ቡድናችን ያገኝዎታል።',
      step5Body:
        'ይህ መረጃ ለአስተባባሪ ፍተሻ ተመዝግቧል — በቀጥታ ከእርስዎ ጋር እስክናረጋግጥ ድረስ ምንም ቀጠሮ ወይም የETB ክፍያ አይጸናም።',
      sendWhatsapp: 'ማጣቀሻውን በዋትስአፕ ይላኩ',
      callPhone: 'ይደውሉ',
      trackPortal: 'ጥያቄውን በደንበኛ ፖርታልዎ ይከታተሉ →',
      signinTrack: 'ንብረቶችን እና ግምቶችን ለመከታተል ወደ ፖርታል ይግቡ →',
      returnHome: 'ወደ መነሻ ገጽ ተመለስ',
      photoErr: 'የተመረጠው ፎቶ ማዘጋጀት አልተቻለም።',
      submitErrFallback: 'ጥያቄውን መላክ አልተቻለም። እባክዎ መረጃዎን ያረጋግጡ።',
      netErr: 'ጥያቄ በመላክ ላይ የኔትወርክ ችግር ተፈጥሯል። እባክዎ ደግመው ይሞክሩ።',
    },
    authPage: {
      loginEyebrow: 'የደንበኛ መግቢያ',
      registerEyebrow: 'የደንበኛ መለያ ይፍጠሩ',
      loginTitle: 'እንኳን ወደ ቦልድፊክስ በደህና ተመለሱ',
      registerTitle: 'የቦልድፊክስ የቤት ፖርታልዎን ያዘጋጁ',
      sub: 'የኢትዮጵያ መኖሪያ ቤቶችዎን፣ የጥገና ታሪክዎን፣ የETB ዋጋ ግምቶችን፣ የተመደቡ ባለሙያዎችን እና የቴሌብር / ሲቢኢ ብር ክፍያዎችን በአንድ ቦታ ያስተዳድሩ።',
      connecting: 'በመገናኘት ላይ...',
      continueGoogle: 'በGoogle ይቀጥሉ',
      registerGoogle: 'በGoogle ይመዝገቡ',
      bullets: [
        'በአዲስ አበባ አንድ ወይም ብዙ መኖሪያ ቤቶችን ይመዝግቡ',
        'ዝርዝር የኢትዮጵያ ብር (ETB) ግምቶችን ይገምግሙ እና ያጽድቁ',
        'የቴሌብር፣ ሲቢኢ ብር ወይም ባንክ ማጣቀሻዎችን ለማረጋገጫ ያስገቡ',
      ],
      protectedLabel: 'የተጠበቀ የደንበኛ መድረክ',
      toRegister: 'አዲስ ደንበኛ ነዎት? ይመዝገቡ →',
      toLogin: 'ቀድመው ተመዝግበዋል? ይግቡ →',
      popupClosedErr: 'መግቢያው ከመጠናቀቁ በፊት መስኮቱ ተዘግቷል።',
      genericErr: 'አሁን መግባት አልተቻለም። እባክዎ ብቅ-ባይ መስኮቶችን (popups) ፈቅደው ደግመው ይሞክሩ።',
    },
    legalPage: {
      privacyEyebrow: 'የግላዊነት ፖሊሲ',
      termsEyebrow: 'ውሎች እና ሁኔታዎች',
      privacyTitle: 'የቦልድፊክስ የግላዊነት ፖሊሲ',
      termsTitle: 'የቦልድፊክስ የአገልግሎት ውሎች',
      privacyParagraphs: (companyName, email) => [
        `${companyName} በኢትዮጵያ የቤት ጥገና አገልግሎቶችን ለመገምገም፣ ቀጠሮ ለመያዝ፣ ዋጋ ለማውጣት እና ለማጠናቀቅ አስፈላጊ የሆኑ የንብረት፣ የመገናኛ፣ የስራ መግለጫ እና የክፍያ ማጣቀሻ መረጃዎችን ብቻ ይሰበስባል።`,
        'የተጫኑ የስራ ፎቶዎች እና የክፍያ ደረሰኞች ለእርስዎ በደንበኛ ፖርታል እና ጥያቄዎን ለሚያስተባብሩ የተፈቀደላቸው የቦልድፊክስ ሰራተኞች ብቻ ይታያሉ።',
        `የንብረት መረጃዎን ለማዘመን ወይም ለማስወገድ በ ${email} ያግኙን።`,
      ],
      termsParagraphs: [
        'የአገልግሎት ጥያቄ ወይም ነጻ የቤት ግምገማ ማስገባት ለአስተባባሪ ፍተሻ የማጣቀሻ መዝገብ ይፈጥራል — የስራ ወሰን፣ የETB ዋጋ እና ቀጠሮ ከእርስዎ ጋር እስኪረጋገጡ ድረስ አስገዳጅ አይደለም።',
        'መደበኛ የጥገና ስራዎች በቦልድፊክስ ባለሙያዎች ይሰራሉ። ልዩ የኤሌክትሪክ፣ የህንጻ መዋቅር ወይም ፈቃድ የሚያስፈልጋቸው ስራዎች በጽሑፍ ፈቃድዎ ከተረጋገጡ ልዩ አጋሮች ጋር ሊቀናጁ ይችላሉ።',
        'ሁሉም ክፍያዎች በኢትዮጵያ ብር (ETB) ይሰላሉ። በቴሌብር፣ ሲቢኢ ብር ወይም በባንክ የተፈጸሙ ክፍያዎች በቦልድፊክስ አስተዳደር ተረጋግጠው ይጸድቃሉ።',
      ],
    },
  },
};

export function formatAddisTimeLabel(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-ET', {
      timeZone: 'Africa/Addis_Ababa',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}
