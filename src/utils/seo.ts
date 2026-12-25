import {
  DEFAULT_BUSINESS_CONFIG,
  DEFAULT_FAQS,
  DEFAULT_MEMBERSHIP_PLANS,
  DEFAULT_PROJECT_SHOWCASES,
  DEFAULT_REVIEWS,
  DEFAULT_SERVICE_AREAS,
} from '../data/defaultSiteConfig.ts';
import { DEFAULT_FAQS_AM } from '../data/defaultSiteConfigAm.ts';
import { TRUSTED_CLIENTS } from '../data/trustedClients.ts';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { SERVICE_CATEGORIES_AM } from '../data/servicesCatalogAm.ts';
import { normalizeRoute, stripLangPrefix } from './wpRuntime.ts';

export interface RouteSeoMeta {
  route: string;
  lang: 'en' | 'am';
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  noindex?: boolean;
}

export interface AlternateUrls {
  en: string;
  am: string;
  xDefault: string;
}

export const DEFAULT_PRODUCTION_SITE_URL = 'https://boldfix.et';
export const DEFAULT_OG_IMAGE_PATH = '/assets/aistudio/photo_18_2026-12-17_00-04-15_d58d800a.jpg';
export const DEFAULT_HERO_PRELOAD_WEBP = '/assets/aistudio/photo_18_2026-12-17_00-04-15_d58d800a.webp';

export const STATIC_PUBLIC_ROUTES: string[] = [
  '/',
  '/services/',
  '/how-it-works/',
  '/pricing/',
  '/professionals/',
  '/reviews/',
  '/about/',
  '/service-areas/',
  '/faqs/',
  '/book/',
  '/contact/',
  '/privacy/',
  '/terms/',
];

export const APP_ONLY_ROUTES: string[] = ['/login/', '/register/', '/portal/', '/admin/'];

export function getEnglishPublicRoutes(): string[] {
  return [
    ...STATIC_PUBLIC_ROUTES,
    ...SERVICE_CATEGORIES.map((s) => `/services/${s.slug}/`),
  ];
}

export function getAllPrerenderRoutes(): string[] {
  const enRoutes = getEnglishPublicRoutes();
  const amRoutes = enRoutes.map((r) => (r === '/' ? '/am/' : `/am${r}`));
  return [...enRoutes, ...amRoutes];
}

export function normalizeSiteUrl(rawUrl?: string | null): string {
  const cleaned = (rawUrl || '').trim().replace(/\/+$/, '');
  if (!cleaned) return DEFAULT_PRODUCTION_SITE_URL;
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    return cleaned;
  }
  return `https://${cleaned}`;
}

export function toAbsoluteUrl(pathOrUrl: string, siteUrl: string): string {
  if (!pathOrUrl) return normalizeSiteUrl(siteUrl);
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const base = normalizeSiteUrl(siteUrl);
  const rel = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${rel}`;
}

function clampText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;·\-–—]+$/, '')}.`;
}

const ROUTE_META_EN: Record<
  string,
  { title: string; description: string; ogImage?: string; noindex?: boolean }
> = {
  '/': {
    title: 'Boldfix Handyman Services | Addis Ababa Maintenance',
    description:
      'Dependable home, office, and commercial maintenance in Addis Ababa. Plumbing, electrical, painting, carpentry & repairs with clear ETB quotes.',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/services/': {
    title: '14 Home & Office Services in Addis Ababa | Boldfix',
    description:
      'Explore plumbing, electrical, painting, carpentry, furniture assembly, doors, drywall, TV mounting, smart home, and office maintenance in Addis Ababa.',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/how-it-works/': {
    title: 'How Boldfix Works | Addis Ababa Maintenance',
    description:
      'Share your home or office repair list, approve clear Ethiopian Birr (ETB) quotations, and get vetted technicians assigned across Addis Ababa.',
  },
  '/pricing/': {
    title: 'Home Care Plans & Custom ETB Quotes | Boldfix',
    description:
      'Compare Essential, Complete, and Premium Home Care plans or request a custom ETB quote for one-time home, office, and commercial repairs.',
  },
  '/professionals/': {
    title: 'Vetted Technicians & Standards | Boldfix Addis Ababa',
    description:
      'Meet Boldfix’s vetted carpentry, electrical, plumbing, painting, and mounting specialists serving homes, offices, NGOs, and clinics in Addis Ababa.',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/reviews/': {
    title: 'Customer Reviews & Addis Ababa Projects | Boldfix',
    description:
      'Browse real customer feedback from Google Business Profile and before-and-after home and office repair projects completed across Addis Ababa.',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/about/': {
    title: 'About Boldfix | Maintenance Team in Addis Ababa',
    description:
      'Based in Lamberet, Addis Ababa, Boldfix provides dependable residential, office, commercial, and NGO facility maintenance across Ethiopia.',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/service-areas/': {
    title: 'Service Areas in Addis Ababa & Ethiopia | Boldfix',
    description:
      'Check Boldfix coverage across Bole, Lamberet, Kotebe, Old Airport, Sarbet, Kazanchis, CMC, Megenagna, Gerji, Piassa, and planned Ethiopian cities.',
  },
  '/faqs/': {
    title: 'FAQs: Quotes, Payments & Booking | Boldfix',
    description:
      'Answers on free assessments, custom ETB quotes, Telebirr and CBE Birr payments, Addis Ababa coverage, and ongoing property maintenance.',
  },
  '/book/': {
    title: 'Book a Handyman or Free Assessment | Boldfix',
    description:
      'Request an on-site home, office, or commercial assessment and custom ETB repair quote in Addis Ababa. Pay via Telebirr, CBE Birr, or bank transfer.',
  },
  '/contact/': {
    title: 'Contact Boldfix Handyman | +251 94 471 5995',
    description:
      'Call +251 94 471 5995, chat on WhatsApp, or visit Boldfix on Wesen Road, Lamberet, Addis Ababa (Mon–Sat, 8:30 AM–5:30 PM EAT).',
  },
  '/privacy/': {
    title: 'Privacy Policy | Boldfix Handyman Services',
    description:
      'How Boldfix Handyman Services collects, secures, and manages residential, office, and commercial customer maintenance records in Ethiopia.',
  },
  '/terms/': {
    title: 'Terms & Conditions | Boldfix Handyman Services',
    description:
      'Service terms, ETB quotation approvals, and home, office, and commercial maintenance guidelines for Boldfix Handyman Services in Ethiopia.',
  },
  '/404/': {
    title: 'Page Not Found (404) | Boldfix',
    description: 'The requested page could not be found on Boldfix Handyman Services.',
    noindex: true,
  },
  '/login/': {
    title: 'Customer Login | Boldfix Portal',
    description: 'Sign in to manage your Addis Ababa properties, tasks, quotations, and ETB invoices.',
    noindex: true,
  },
  '/register/': {
    title: 'Create Account | Boldfix Portal',
    description: 'Create your Boldfix Customer Portal account to track maintenance requests and ETB quotes.',
    noindex: true,
  },
  '/portal/': {
    title: 'Customer Dashboard | Boldfix Portal',
    description: 'View your properties, tasks, ETB quotations, and payment receipts.',
    noindex: true,
  },
  '/admin/': {
    title: 'Administration Console | Boldfix',
    description: 'Boldfix internal operations and site configuration console.',
    noindex: true,
  },
};

const ROUTE_META_AM: Record<
  string,
  { title: string; description: string; ogImage?: string; noindex?: boolean }
> = {
  '/': {
    title: 'ቦልድፊክስ የጥገና አገልግሎት | አዲስ አበባ',
    description:
      'በአዲስ አበባ አስተማማኝ የቤት፣ የቢሮ እና የንግድ ቦታ ጥገና። ቧንቧ፣ ኤሌክትሪክ፣ ቀለም፣ እንጨት ስራ እና ሌሎችም በግልጽ ETB ግምት።',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/services/': {
    title: '14 የቤት እና የቢሮ ጥገና አገልግሎቶች | ቦልድፊክስ',
    description:
      'በአዲስ አበባ የቧንቧ፣ ኤሌክትሪክ፣ ቀለም፣ እንጨት ስራ፣ የቤት ዕቃ መገጣጠም፣ በርና መስኮት፣ ቲቪ መስቀል እና የቢሮ ጥገና አገልግሎቶችን ያስሱ።',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/how-it-works/': {
    title: 'ቦልድፊክስ እንዴት ይሰራል | አዲስ አበባ',
    description:
      'የጥገና ዝርዝርዎን ያጋሩ፣ ግልጽ የኢትዮጵያ ብር (ETB) የዋጋ ግምት ያጽድቁ እና የተረጋገጡ ባለሙያዎች በአዲስ አበባ እንዲሰሩዎት ያድርጉ።',
  },
  '/pricing/': {
    title: 'የቤት እንክብካቤ ፓኬጆች እና ETB ዋጋ | ቦልድፊክስ',
    description:
      'መሰረታዊ፣ ሙሉ እና ልዩ የቤት እንክብካቤ ፓኬጆችን ያወዳድሩ ወይም ለአንድ ጊዜ ጥገና ግልጽ የኢትዮጵያ ብር (ETB) ግምት ይጠይቁ።',
  },
  '/professionals/': {
    title: 'የተረጋገጡ ባለሙያዎች | ቦልድፊክስ አዲስ አበባ',
    description:
      'ለቤቶች፣ ቢሮዎች፣ NGOዎች እና ክሊኒኮች አገልግሎት የሚሰጡ የተረጋገጡ የቦልድፊክስ የቧንቧ፣ ኤሌክትሪክ፣ እንጨት እና ቀለም ባለሙያዎችን ይተዋወቁ።',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/reviews/': {
    title: 'የደንበኞች አስተያየት እና ስራዎች | ቦልድፊክስ',
    description:
      'በGoogle ቢዝነስ መገለጫ የተረጋገጡ የደንበኞች አስተያየቶችን እና በአዲስ አበባ የተሰሩ የበፊት እና በኋላ የጥገና ስራዎችን ይመልከቱ።',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/about/': {
    title: 'ስለ ቦልድፊክስ | አዲስ አበባ ጥገና አገልግሎት',
    description:
      'ዋና ቢሮውን በላምበረት፣ አዲስ አበባ ያደረገው ቦልድፊክስ ለቤቶች፣ ቢሮዎች እና ድርጅቶች የተደራጀ የጥገና አገልግሎት ይሰጣል።',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/service-areas/': {
    title: 'የአገልግሎት ክልሎች | አዲስ አበባ እና ኢትዮጵያ',
    description:
      'በቦሌ፣ ላምበረት፣ ኮተቤ፣ ኦልድ ኤርፖርት፣ ሳርቤት፣ ካዛንቺስ፣ ሲኤምሲ፣ መገናኛ፣ ገርጂ፣ ፒያሳ እና ሌሎች ከተሞች ያለውን ሽፋን ያረጋግጡ።',
  },
  '/faqs/': {
    title: 'ተደጋጋሚ ጥያቄዎች | ቦልድፊክስ አዲስ አበባ',
    description:
      'ስለ ነጻ የቤት ግምገማ፣ ግልጽ የETB ዋጋ ግምት፣ ቴሌብርና ሲቢኢ ብር ክፍያዎች፣ የአዲስ አበባ ሽፋን እና ቀጠሮ መረጃዎችን ያግኙ።',
  },
  '/book/': {
    title: 'ጥገና ወይም ነጻ ግምገማ ይዘዙ | ቦልድፊክስ',
    description:
      'በአዲስ አበባ የቤት ወይም የቢሮ ጥገና ጉብኝት እና ግልጽ የETB ዋጋ ግምት ይጠይቁ። በቴሌብር፣ ሲቢኢ ብር ወይም ባንክ ይክፈሉ።',
  },
  '/contact/': {
    title: 'ቦልድፊክስን ያግኙ | +251 94 471 5995',
    description:
      'በ+251 94 471 5995 ይደውሉ፣ በዋትስአፕ ይጻፉልን ወይም በወሰን መንገድ፣ ላምበረት፣ አዲስ አበባ ያለውን ቢሮአችንን ይጎብኙ።',
  },
  '/privacy/': {
    title: 'የግላዊነት ፖሊሲ | ቦልድፊክስ',
    description: 'ቦልድፊክስ የደንበኞችን የጥገና እና የአድራሻ መረጃዎች እንዴት እንደሚሰበስብ እና እንደሚጠብቅ ይወቁ።',
  },
  '/terms/': {
    title: 'ውሎች እና ሁኔታዎች | ቦልድፊክስ',
    description: 'በኢትዮጵያ ለቦልድፊክስ የቤት እና የቢሮ ጥገና አገልግሎቶች የሚተገበሩ ውሎች እና የዋጋ ማጽደቂያ መመሪያዎች።',
  },
  '/404/': {
    title: 'ገጹ አልተገኘም (404) | ቦልድፊክስ',
    description: 'የፈለጉት ገጽ በቦልድፊክስ ድህረ-ገጽ ላይ አልተገኘም።',
    noindex: true,
  },
};

export function getAlternateUrls(route: string, siteUrl: string): AlternateUrls | null {
  const base = normalizeSiteUrl(siteUrl);
  const { baseRoute } = stripLangPrefix(route);

  if (
    baseRoute === '/404/' ||
    APP_ONLY_ROUTES.includes(baseRoute) ||
    baseRoute.startsWith('/__')
  ) {
    return null;
  }

  const isKnownStatic = STATIC_PUBLIC_ROUTES.includes(baseRoute);
  const isKnownService =
    baseRoute.startsWith('/services/') &&
    SERVICE_CATEGORIES.some((s) => baseRoute === `/services/${s.slug}/`);

  if (!isKnownStatic && !isKnownService) {
    return null;
  }

  const enUrl = baseRoute === '/' ? `${base}/` : `${base}${baseRoute}`;
  const amUrl = baseRoute === '/' ? `${base}/am/` : `${base}/am${baseRoute}`;
  return {
    en: enUrl,
    am: amUrl,
    xDefault: enUrl,
  };
}

export function getRouteSeoMeta(route: string, siteUrl: string): RouteSeoMeta {
  const base = normalizeSiteUrl(siteUrl);
  const normalized = normalizeRoute(route);
  const { lang, baseRoute } = stripLangPrefix(normalized);
  const isAm = lang === 'am';

  if (baseRoute.startsWith('/services/') && baseRoute !== '/services/') {
    const slug = baseRoute.replace('/services/', '').split('/')[0] || '';
    const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
    if (category) {
      const amCat = SERVICE_CATEGORIES_AM[category.slug];
      const canonicalPath = isAm
        ? `/am/services/${category.slug}/`
        : `/services/${category.slug}/`;
      const rawTitle = isAm
        ? `${category.amharicTitle} | ቦልድፊክስ`
        : `${category.title} Addis Ababa | Boldfix`;
      const rawDesc = isAm && amCat ? amCat.shortDescription : category.shortDescription;
      return {
        route: canonicalPath,
        lang,
        title: clampText(rawTitle, 60),
        description: clampText(rawDesc, 155),
        canonicalUrl: `${base}${canonicalPath}`,
        ogType: 'website',
        ogImage: toAbsoluteUrl(category.imageUrl || DEFAULT_OG_IMAGE_PATH, base),
        noindex: false,
      };
    }
  }

  const table = isAm ? ROUTE_META_AM : ROUTE_META_EN;
  const entry = table[baseRoute] || ROUTE_META_EN[baseRoute];

  if (!entry) {
    const nf = table['/404/'] || ROUTE_META_EN['/404/'];
    return {
      route: isAm ? '/am/404/' : '/404/',
      lang,
      title: nf.title,
      description: nf.description,
      canonicalUrl: isAm ? `${base}/am/404/` : `${base}/404/`,
      ogType: 'website',
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, base),
      noindex: true,
    };
  }

  const canonicalPath = isAm
    ? baseRoute === '/'
      ? '/am/'
      : `/am${baseRoute}`
    : baseRoute;

  return {
    route: canonicalPath,
    lang,
    title: clampText(entry.title, 60),
    description: clampText(entry.description, 155),
    canonicalUrl: `${base}${canonicalPath}`,
    ogType: 'website',
    ogImage: toAbsoluteUrl(entry.ogImage || DEFAULT_OG_IMAGE_PATH, base),
    noindex: Boolean(entry.noindex),
  };
}

export function buildLocalBusinessJsonLd(
  siteUrl: string,
  lang: 'en' | 'am' = 'en',
): Record<string, unknown> {
  const base = normalizeSiteUrl(siteUrl);
  const activeNeighborhoods =
    DEFAULT_SERVICE_AREAS.find((c) => c.city === 'Addis Ababa')?.neighborhoods.map((n) => ({
      '@type': 'Place',
      name: `${n.name}, ${n.subCity}, Addis Ababa, Ethiopia`,
    })) || [];
  const cities = DEFAULT_SERVICE_AREAS.map((c) => ({
    '@type': 'City',
    name: c.city,
  }));

  const isAm = lang === 'am';

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${base}/#organization`,
    name: DEFAULT_BUSINESS_CONFIG.companyName,
    alternateName: 'ቦልድፊክስ የቤት ጥገና አገልግሎት',
    slogan: isAm ? 'አንድ ጥሪ። ቦልድፊክስ መፍትሔ።' : 'One Call. The Bold Fix.',
    inLanguage: lang,
    description: isAm
      ? 'በአዲስ አበባ የቧንቧ፣ ኤሌክትሪክ፣ ቀለም፣ እንጨት ስራ፣ የቤት ዕቃ መገጣጠም፣ በርና መስኮት፣ ቲቪ መስቀል እና ስማርት ሆም ጥገና አገልግሎቶች በግልጽ የኢትዮጵያ ብር (ETB) ግምት።'
      : 'Addis Ababa residential and commercial handyman maintenance company offering plumbing, electrical, painting, carpentry, furniture assembly, door & window repairs, drywall patching, TV mounting, smart home installation, and Home Care plans with Ethiopian Birr (ETB) quoting.',
    url: isAm ? `${base}/am/` : `${base}/`,
    logo: toAbsoluteUrl('/assets/aistudio/photo_2026-08-21_01-28-30_192a66f8.jpg', base),
    image: [
      toAbsoluteUrl('/assets/aistudio/photo_18_2026-12-17_00-04-15_d58d800a.jpg', base),
      toAbsoluteUrl('/assets/aistudio/photo_16_2026-12-17_00-05-25_16e95dcd.jpg', base),
      toAbsoluteUrl('/assets/aistudio/photo_16_2026-12-17_00-04-15_bcebe58a.jpg', base),
    ],
    telephone: '+251944715995',
    email: DEFAULT_BUSINESS_CONFIG.email,
    priceRange: 'ETB',
    currenciesAccepted: 'ETB',
    paymentAccepted: 'Telebirr, CBE Birr, Local Bank Transfer',
    knowsLanguage: ['en', 'am'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Wesen Road, Lamberet',
      addressLocality: 'Addis Ababa',
      addressRegion: 'Addis Ababa',
      postalCode: '1000',
      addressCountry: 'ET',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 9.024739,
      longitude: 38.8236771,
    },
    hasMap: DEFAULT_BUSINESS_CONFIG.googleBusinessProfileUrl,
    sameAs: [DEFAULT_BUSINESS_CONFIG.googleBusinessProfileUrl],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:30',
        closes: '17:30',
      },
    ],
    areaServed: [...cities, ...activeNeighborhoods],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isAm
        ? 'የቦልድፊክስ የቤት እና የቢሮ ጥገና አገልግሎቶች (አዲስ አበባ)'
        : 'Boldfix Home & Commercial Maintenance Services (Addis Ababa)',
      itemListElement: SERVICE_CATEGORIES.map((cat) => {
        const amCat = SERVICE_CATEGORIES_AM[cat.slug];
        return {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAm ? cat.amharicTitle : cat.title,
            alternateName: isAm ? cat.title : cat.amharicTitle,
            description: isAm && amCat ? amCat.shortDescription : cat.shortDescription,
            url: isAm ? `${base}/am/services/${cat.slug}/` : `${base}/services/${cat.slug}/`,
            areaServed: {
              '@type': 'City',
              name: 'Addis Ababa',
            },
          },
        };
      }),
    },
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }> = DEFAULT_FAQS,
  lang: 'en' | 'am' = 'en',
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildRouteJsonLdList(route: string, siteUrl: string): Array<Record<string, unknown>> {
  const base = normalizeSiteUrl(siteUrl);
  const { lang, baseRoute } = stripLangPrefix(route);
  const isAm = lang === 'am';

  if (baseRoute === '/404/' || APP_ONLY_ROUTES.includes(baseRoute)) {
    return [];
  }

  const schemas: Array<Record<string, unknown>> = [buildLocalBusinessJsonLd(base, lang)];

  if (baseRoute === '/' || baseRoute === '/faqs/') {
    schemas.push(buildFaqJsonLd(isAm ? DEFAULT_FAQS_AM : DEFAULT_FAQS, lang));
  }

  const homeUrl = isAm ? `${base}/am/` : `${base}/`;
  const homeLabel = isAm ? 'መነሻ' : 'Home';
  const servicesUrl = isAm ? `${base}/am/services/` : `${base}/services/`;
  const servicesLabel = isAm ? 'አገልግሎቶች' : 'Services';

  if (baseRoute.startsWith('/services/') && baseRoute !== '/services/') {
    const slug = baseRoute.replace('/services/', '').split('/')[0] || '';
    const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
    if (category) {
      const amCat = SERVICE_CATEGORIES_AM[category.slug];
      const svcUrl = isAm
        ? `${base}/am/services/${category.slug}/`
        : `${base}/services/${category.slug}/`;
      const svcName = isAm ? category.amharicTitle : category.title;
      const svcAlt = isAm ? category.title : category.amharicTitle;
      const svcDesc = isAm && amCat ? amCat.fullDescription : category.fullDescription;
      const svcFaqs = isAm && amCat ? amCat.faqs : category.faqs;

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        inLanguage: lang,
        name: svcName,
        alternateName: svcAlt,
        serviceType: svcName,
        description: svcDesc,
        provider: {
          '@id': `${base}/#organization`,
        },
        areaServed: {
          '@type': 'City',
          name: 'Addis Ababa',
        },
        url: svcUrl,
      });
      schemas.push(
        buildBreadcrumbJsonLd([
          { name: homeLabel, url: homeUrl },
          { name: servicesLabel, url: servicesUrl },
          { name: svcName, url: svcUrl },
        ]),
      );
      if (svcFaqs.length > 0) {
        schemas.push(buildFaqJsonLd(svcFaqs, lang));
      }
    }
  } else if (baseRoute !== '/') {
    const meta = getRouteSeoMeta(route, base);
    schemas.push(
      buildBreadcrumbJsonLd([
        { name: homeLabel, url: homeUrl },
        { name: meta.title.split('|')[0].trim(), url: meta.canonicalUrl },
      ]),
    );
  }

  return schemas;
}

export function buildLlmsTxt(siteUrl: string): string {
  const base = normalizeSiteUrl(siteUrl);
  const addisNeighborhoods =
    DEFAULT_SERVICE_AREAS.find((c) => c.city === 'Addis Ababa')?.neighborhoods
      .map((n) => `${n.name} (${n.subCity})`)
      .join(', ') || 'Addis Ababa';
  const expansionCities = DEFAULT_SERVICE_AREAS.filter((c) => c.status === 'planned')
    .map((c) => c.city)
    .join(', ');

  return [
    `# ${DEFAULT_BUSINESS_CONFIG.companyName}`,
    ``,
    `> One Call. The Bold Fix. Ethiopia's organized residential and commercial handyman maintenance company based in Addis Ababa, with full English and Amharic support and transparent Ethiopian Birr (ETB) quoting.`,
    ``,
    `## Key Business Facts`,
    `- **Legal / Brand Name**: ${DEFAULT_BUSINESS_CONFIG.companyName} (ቦልድፊክስ የቤት ጥገና አገልግሎት)`,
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
      (s) =>
        `- [${s.title} (${s.amharicTitle})](${base}/services/${s.slug}/): ${s.shortDescription} [${s.executionScope === 'direct' ? 'Performed directly by Boldfix' : 'Managed with licensed partners where required'}]`,
    ),
    ``,
    `## Trusted Organizations & Clinics Served`,
    ...TRUSTED_CLIENTS.map((c) => `- ${c.name} (${c.sector})`),
    ``,
    `## Core Pages (English & Amharic)`,
    `- [Homepage](${base}/) | [አማርኛ](${base}/am/)`,
    `- [All Services](${base}/services/) | [አማርኛ](${base}/am/services/)`,
    `- [How It Works](${base}/how-it-works/) | [አማርኛ](${base}/am/how-it-works/)`,
    `- [Home Care Membership Plans](${base}/pricing/) | [አማርኛ](${base}/am/pricing/)`,
    `- [Our Professionals](${base}/professionals/) | [አማርኛ](${base}/am/professionals/)`,
    `- [Reviews & Before/After Projects](${base}/reviews/) | [አማርኛ](${base}/am/reviews/)`,
    `- [Service Areas](${base}/service-areas/) | [አማርኛ](${base}/am/service-areas/)`,
    `- [Frequently Asked Questions](${base}/faqs/) | [አማርኛ](${base}/am/faqs/)`,
    `- [Book a Service or Free Assessment](${base}/book/) | [አማርኛ](${base}/am/book/)`,
    `- [Contact Us](${base}/contact/) | [አማርኛ](${base}/am/contact/)`,
    ``,
    `## Common Questions`,
    ...DEFAULT_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, ``]),
  ].join('\n');
}

export function buildSitemapXml(siteUrl: string, routes: string[] = getAllPrerenderRoutes()): string {
  const base = normalizeSiteUrl(siteUrl);
  const lastmod = new Date().toISOString().slice(0, 10);
  const urlNodes = routes
    .map((route) => {
      const normalized = normalizeRoute(route);
      const { baseRoute } = stripLangPrefix(normalized);
      const loc = `${base}${normalized}`;
      const priority =
        baseRoute === '/' ? '1.0' : baseRoute === '/services/' || baseRoute === '/book/' ? '0.9' : '0.8';
      const alternates = getAlternateUrls(normalized, base);
      const xhtmlLines = alternates
        ? [
            `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(alternates.en)}" />`,
            `    <xhtml:link rel="alternate" hreflang="am" href="${escapeXml(alternates.am)}" />`,
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(alternates.xDefault)}" />`,
          ]
        : [];
      return [
        `  <url>`,
        `    <loc>${escapeXml(loc)}</loc>`,
        ...xhtmlLines,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>weekly</changefreq>`,
        `    <priority>${priority}</priority>`,
        `  </url>`,
      ].join('\n');
    })
    .join('\n');

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    urlNodes,
    `</urlset>`,
  ].join('\n');
}

export function buildRobotsTxt(siteUrl: string): string {
  const base = normalizeSiteUrl(siteUrl);
  const sharedDisallows = [
    `Disallow: /login`,
    `Disallow: /register`,
    `Disallow: /portal`,
    `Disallow: /admin`,
    `Disallow: /api/`,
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
    ``,
  ].join('\n');
}

export function buildStaticSiteDataJson(): string {
  const { smsProviderStatus: _omitted, ...publicBusiness } = DEFAULT_BUSINESS_CONFIG;
  return JSON.stringify(
    {
      business: publicBusiness,
      serviceAreas: DEFAULT_SERVICE_AREAS,
      membershipPlans: DEFAULT_MEMBERSHIP_PLANS,
      faqs: DEFAULT_FAQS,
      projectShowcases: DEFAULT_PROJECT_SHOWCASES,
      professionals: [],
      reviews: DEFAULT_REVIEWS,
    },
    null,
    2,
  );
}

export function buildPleskHtaccess(options: { nodeBackend?: boolean } = {}): string {
  const apiRule = options.nodeBackend
    ? `# Allow Node.js (app.js / server.ts) to handle /api/* requests`
    : `# Return real 404 for unmounted API endpoints instead of returning HTML\nRewriteRule ^api/ - [R=404,L]`;
  return `# Boldfix Prerendered Static Hosting Rules for Plesk (Apache)
Options -Indexes
RewriteEngine On
ErrorDocument 404 /404.html

# Enforce HTTPS and non-www canonical host (https://boldfix.et)
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} ^www\\.boldfix\\.et$ [NC]
RewriteRule ^ https://boldfix.et%{REQUEST_URI} [R=301,L]

# Serve static site configuration JSON quickly on Plesk
RewriteRule ^api/public/site-data/?$ /site-data.json [L]

${apiRule}

# Enforce trailing slash on prerendered route directories (except files with extensions)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !/$
RewriteCond %{REQUEST_URI} !\\.[a-zA-Z0-9]{1,8}$
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule ^(.*)$ /$1/ [R=301,L]

# Preserve existing files, prerendered route directories, assets, sitemap.xml, robots.txt, llms.txt
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Route ONLY private/app SPA pages to 200.html (noindex). Unknown URLs return real HTTP 404 via /404.html
RewriteRule ^(login|register|portal|admin)(/.*)?$ /200.html [L]

<IfModule mod_headers.c>
  # Hashed/versioned Vite assets under /assets/ can be cached immutably (1 year)
  <FilesMatch "\\.(js|css|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  # Unversioned images are NOT marked immutable so replacements appear after revalidation
  <FilesMatch "\\.(jpg|jpeg|png|webp|svg|ico)$">
    Header set Cache-Control "public, max-age=604800, must-revalidate"
  </FilesMatch>
  # HTML, sitemaps, feeds, and JSON revalidate frequently
  <FilesMatch "\\.(html|xml|txt|json)$">
    Header set Cache-Control "public, max-age=300, must-revalidate"
  </FilesMatch>
</IfModule>
`;
}

export function buildHeadSeoBlock(route: string, siteUrl: string): string {
  const meta = getRouteSeoMeta(route, siteUrl);
  const { lang, baseRoute } = stripLangPrefix(meta.route);
  const isHome = baseRoute === '/' && !meta.noindex;
  const alternates = meta.noindex ? null : getAlternateUrls(meta.route, siteUrl);
  const schemas = meta.noindex ? [] : buildRouteJsonLdList(meta.route, siteUrl);
  const schemaScripts = schemas
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-boldfix-jsonld="true">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n');

  const lines = [
    `    <title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`,
  ];

  if (alternates) {
    lines.push(
      `    <link rel="alternate" hreflang="en" href="${escapeHtml(alternates.en)}" />`,
      `    <link rel="alternate" hreflang="am" href="${escapeHtml(alternates.am)}" />`,
      `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(alternates.xDefault)}" />`,
    );
  }

  if (isHome) {
    lines.push(
      `    <link rel="preload" as="image" type="image/webp" href="${DEFAULT_HERO_PRELOAD_WEBP}" fetchpriority="high" />`,
    );
  }

  lines.push(
    meta.noindex
      ? `    <meta name="robots" content="noindex, follow" />`
      : `    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `    <meta name="geo.region" content="ET-AA" />`,
    `    <meta name="geo.placename" content="Addis Ababa, Ethiopia" />`,
    `    <meta name="geo.position" content="9.024739;38.8236771" />`,
    `    <meta name="ICBM" content="9.024739, 38.8236771" />`,
    `    <meta property="og:site_name" content="Boldfix Handyman Services" />`,
    `    <meta property="og:locale" content="${lang === 'am' ? 'am_ET' : 'en_ET'}" />`,
    `    <meta property="og:locale:alternate" content="${lang === 'am' ? 'en_ET' : 'am_ET'}" />`,
    `    <meta property="og:type" content="${meta.ogType}" />`,
    `    <meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
  );

  if (schemaScripts) {
    lines.push(schemaScripts);
  }

  return lines.join('\n');
}

export function injectPrerenderedHtml(
  templateHtml: string,
  opts: { route: string; appHtml: string; siteUrl: string },
): string {
  const { lang } = stripLangPrefix(opts.route);
  const headBlock = buildHeadSeoBlock(opts.route, opts.siteUrl);
  let output = templateHtml;

  // Set <html lang="..."> accurately per prerendered language route
  output = output.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"`);

  const markerRegex = /<!-- BOLDFIX_SEO_HEAD_START -->[\s\S]*?<!-- BOLDFIX_SEO_HEAD_END -->/;
  if (markerRegex.test(output)) {
    output = output.replace(
      markerRegex,
      `<!-- BOLDFIX_SEO_HEAD_START -->\n${headBlock}\n    <!-- BOLDFIX_SEO_HEAD_END -->`,
    );
  } else {
    output = output.replace(/<title>[\s\S]*?<\/title>/, headBlock);
  }

  output = output.replace('<div id="root"></div>', `<div id="root">${opts.appHtml}</div>`);
  return output;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(value: string): string {
  return escapeHtml(value).replace(/'/g, '&apos;');
}
