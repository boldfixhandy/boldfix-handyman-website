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
    quickServicesLabel: string;
    quickServices: Array<{ slug: string; label: string }>;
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

export const EN_TRANSLATIONS: SiteTranslations = {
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
      tagline: 'Handyman & Repair Services · Addis Ababa',
      headline: 'Reliable handyman & repair services for homes and offices.',
      supporting:
        'Plumbing, electrical, painting, carpentry, doors & locks, and TV mounting—handled by one vetted team with clear ETB quotes before work starts.',
      areaLabel: 'Check availability in your neighborhood',
      coverageMap: 'View coverage map',
      cityLabel: 'City',
      neighborhoodLabel: 'Neighborhood',
      areaPlaceholder: 'Area / Sub-city',
      checkAvailability: 'Check availability',
      requestVisit: 'Request visit →',
      joinWaitlist: 'Join waitlist →',
      primaryCta: 'Book a Repair',
      secondaryCta: 'See All 14 Services',
      trustNote: 'Serving Addis Ababa homes & offices · Mon–Sat, 8:30 AM–5:30 PM',
      quotesBillingEtb: 'Clear quotes in ETB',
      publishedReviewsLabel: (count) =>
        `${count} verified customer ${count === 1 ? 'review' : 'reviews'} published`,
      quickServicesLabel: 'What we fix',
      quickServices: [
        { slug: 'plumbing', label: 'Plumbing' },
        { slug: 'electrical', label: 'Electrical' },
        { slug: 'painting-finishing', label: 'Painting' },
        { slug: 'carpentry-woodwork', label: 'Carpentry' },
        { slug: 'doors-windows', label: 'Doors & Locks' },
        { slug: 'tv-mounting-shelving', label: 'TV Mounting' },
      ],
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
      googleRatingBadge: 'Verified Reviews on Google Business Profile · Addis Ababa',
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
      sub: 'Every review displayed here comes directly from a verified Boldfix customer visit or our Google Business Profile—never generated placeholders.',
      googleRatingHeadline: 'Verified Reviews on Google Business Profile',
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

