import {
  DEFAULT_BUSINESS_CONFIG,
  DEFAULT_FAQS,
  DEFAULT_MEMBERSHIP_PLANS,
  DEFAULT_PROJECT_SHOWCASES,
  DEFAULT_SERVICE_AREAS,
} from '../data/defaultSiteConfig.ts';
import { TRUSTED_CLIENTS } from '../data/trustedClients.ts';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';

export interface RouteSeoMeta {
  route: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  noindex?: boolean;
}

export const DEFAULT_PRODUCTION_SITE_URL = 'https://boldfix.et';
export const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/boldfix_hero_enhanced_1797455522375.jpg';

export const STATIC_PUBLIC_ROUTES: string[] = [
  '/',
  '/services',
  '/how-it-works',
  '/pricing',
  '/professionals',
  '/reviews',
  '/about',
  '/service-areas',
  '/faqs',
  '/book',
  '/contact',
  '/privacy',
  '/terms',
];

export function getAllPrerenderRoutes(): string[] {
  return [
    ...STATIC_PUBLIC_ROUTES,
    ...SERVICE_CATEGORIES.map((s) => `/services/${s.slug}`),
  ];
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

const ROUTE_META_BASE: Record<
  string,
  { title: string; description: string; ogImage?: string; noindex?: boolean }
> = {
  '/': {
    title: 'Boldfix Handyman Services | Addis Ababa Home Maintenance',
    description:
      'One Call. The Bold Fix. Ethiopia’s organized handyman & home maintenance partner in Addis Ababa. Transparent ETB quotes, Telebirr & CBE Birr payments.',
    ogImage: DEFAULT_OG_IMAGE_PATH,
  },
  '/services': {
    title: '14 Home Maintenance Services in Addis Ababa | Boldfix',
    description:
      'Explore plumbing, electrical, painting, carpentry, furniture assembly, doors & windows, drywall repairs, TV mounting, smart home, and office care in Ethiopia.',
    ogImage: '/src/assets/images/office_painting_team_1797489565317.jpg',
  },
  '/how-it-works': {
    title: 'How Boldfix Works | Organized Home Care in Addis Ababa',
    description:
      'Share your maintenance list, approve clear Ethiopian Birr (ETB) quotations, and get vetted technicians assigned across Addis Ababa.',
  },
  '/pricing': {
    title: 'Home Care Plans & Custom ETB Pricing | Boldfix Ethiopia',
    description:
      'Compare Essential, Complete, and Premium Home Care plans or request a custom ETB quote for one-time repairs in Addis Ababa.',
  },
  '/professionals': {
    title: 'Vetted Technicians & Craft Standards | Boldfix Addis Ababa',
    description:
      'Meet Boldfix’s vetted carpentry, electrical, plumbing, painting, and mounting specialists serving homes, NGOs, and clinics in Addis Ababa.',
    ogImage: '/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg',
  },
  '/reviews': {
    title: '4.8 ★ Customer Reviews & Addis Ababa Projects | Boldfix',
    description:
      'Browse Before & After Addis Ababa home repair projects and verified reviews from Boldfix’s 4.8-star Google Business Profile.',
    ogImage: '/src/assets/images/tv_mounting_finished_1797490301860.jpg',
  },
  '/about': {
    title: 'About Boldfix | Trusted Home & Facility Care in Ethiopia',
    description:
      'Headquartered in Lamberet, Addis Ababa, Boldfix delivers dependable residential and NGO facility maintenance across Ethiopia.',
    ogImage: '/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg',
  },
  '/service-areas': {
    title: 'Service Areas in Addis Ababa & Ethiopia | Boldfix',
    description:
      'Check Boldfix coverage across Bole, Lamberet, Kotebe, Old Airport, Sarbet, Kazanchis, CMC, Megenagna, Gerji, Piassa, and expansion cities.',
  },
  '/faqs': {
    title: 'FAQs: Pricing, ETB Payments & Booking | Boldfix',
    description:
      'Answers on Free Home Assessments, custom ETB quotes, Telebirr & CBE Birr payments, Addis Ababa coverage, and service guarantees.',
  },
  '/book': {
    title: 'Book a Handyman or Free Assessment | Boldfix Addis Ababa',
    description:
      'Request an on-site home assessment or custom ETB repair quote in Addis Ababa. Pay easily via Telebirr, CBE Birr, or local bank transfer.',
  },
  '/contact': {
    title: 'Contact Boldfix Handyman Services | +251 94 471 5995',
    description:
      'Call +251 94 471 5995, chat on WhatsApp, or visit Boldfix on Wesen Road, Lamberet, Addis Ababa (Mon–Sat, 8:30 AM–5:30 PM EAT).',
  },
  '/privacy': {
    title: 'Privacy Policy | Boldfix Handyman Services Ethiopia',
    description:
      'How Boldfix Handyman Services collects, secures, and manages residential customer and property maintenance records in Ethiopia.',
  },
  '/terms': {
    title: 'Terms & Conditions | Boldfix Handyman Services Ethiopia',
    description:
      'Service terms, ETB quotation approvals, and maintenance coverage guidelines for Boldfix Handyman Services in Ethiopia.',
  },
  '/login': {
    title: 'Customer Login | Boldfix Portal',
    description: 'Sign in to manage your Addis Ababa properties, tasks, quotations, and ETB invoices.',
    noindex: true,
  },
  '/register': {
    title: 'Create Customer Account | Boldfix Portal',
    description: 'Create your Boldfix Customer Portal account to track maintenance requests and ETB quotes.',
    noindex: true,
  },
  '/portal': {
    title: 'Customer Dashboard | Boldfix Portal',
    description: 'View your properties, tasks, ETB quotations, and payment receipts.',
    noindex: true,
  },
  '/admin': {
    title: 'Administration Console | Boldfix',
    description: 'Boldfix internal operations and site configuration console.',
    noindex: true,
  },
};

export function getRouteSeoMeta(route: string, siteUrl: string): RouteSeoMeta {
  const base = normalizeSiteUrl(siteUrl);
  const cleanRoute = route && route !== '/' ? `/${route.replace(/^\/+|\/+$/g, '')}` : '/';

  if (cleanRoute.startsWith('/services/')) {
    const slug = cleanRoute.replace('/services/', '').split('/')[0] || '';
    const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
    if (category) {
      return {
        route: `/services/${category.slug}`,
        title: `${category.title} in Addis Ababa | Boldfix Handyman`,
        description: category.shortDescription,
        canonicalUrl: `${base}/services/${category.slug}`,
        ogType: 'website',
        ogImage: toAbsoluteUrl(category.imageUrl, base),
        noindex: false,
      };
    }
  }

  const entry = ROUTE_META_BASE[cleanRoute] || ROUTE_META_BASE['/'];
  const effectiveRoute = ROUTE_META_BASE[cleanRoute] ? cleanRoute : '/';
  return {
    route: effectiveRoute,
    title: entry.title,
    description: entry.description,
    canonicalUrl: effectiveRoute === '/' ? `${base}/` : `${base}${effectiveRoute}`,
    ogType: 'website',
    ogImage: toAbsoluteUrl(entry.ogImage || DEFAULT_OG_IMAGE_PATH, base),
    noindex: Boolean(entry.noindex),
  };
}

export function buildLocalBusinessJsonLd(siteUrl: string): Record<string, unknown> {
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

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${base}/#organization`,
    name: DEFAULT_BUSINESS_CONFIG.companyName,
    alternateName: 'ቦልድፊክስ የቤት ጥገና አገልግሎት',
    slogan: 'One Call. The Bold Fix.',
    description:
      'Addis Ababa residential and commercial handyman maintenance company offering plumbing, electrical, painting, carpentry, furniture assembly, door & window repairs, drywall patching, TV mounting, smart home installation, and Home Care plans with Ethiopian Birr (ETB) quoting.',
    url: `${base}/`,
    logo: toAbsoluteUrl('/assets/aistudio/photo_2026-08-21_01-28-30_192a66f8.jpg', base),
    image: [
      toAbsoluteUrl('/src/assets/images/boldfix_hero_enhanced_1797455522375.jpg', base),
      toAbsoluteUrl('/src/assets/images/tv_mounting_finished_1797490301860.jpg', base),
      toAbsoluteUrl('/src/assets/images/office_painting_team_1797489565317.jpg', base),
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
      name: 'Boldfix Home & Commercial Maintenance Services (Addis Ababa)',
      itemListElement: SERVICE_CATEGORIES.map((cat) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: cat.title,
          alternateName: cat.amharicTitle,
          description: cat.shortDescription,
          url: `${base}/services/${cat.slug}`,
          areaServed: {
            '@type': 'City',
            name: 'Addis Ababa',
          },
        },
      })),
    },
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }> = DEFAULT_FAQS,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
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
  const schemas: Array<Record<string, unknown>> = [buildLocalBusinessJsonLd(base)];

  if (route === '/' || route === '/faqs') {
    schemas.push(buildFaqJsonLd(DEFAULT_FAQS));
  }

  if (route.startsWith('/services/')) {
    const slug = route.replace('/services/', '').split('/')[0] || '';
    const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
    if (category) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: category.title,
        alternateName: category.amharicTitle,
        serviceType: category.title,
        description: category.fullDescription,
        provider: {
          '@id': `${base}/#organization`,
        },
        areaServed: {
          '@type': 'City',
          name: 'Addis Ababa',
        },
        url: `${base}/services/${category.slug}`,
      });
      schemas.push(
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${base}/` },
          { name: 'Services', url: `${base}/services` },
          { name: category.title, url: `${base}/services/${category.slug}` },
        ]),
      );
      if (category.faqs.length > 0) {
        schemas.push(buildFaqJsonLd(category.faqs));
      }
    }
  } else if (route !== '/') {
    const meta = getRouteSeoMeta(route, base);
    schemas.push(
      buildBreadcrumbJsonLd([
        { name: 'Home', url: `${base}/` },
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
    `- **Website**: ${base}/`,
    `- **Phone & WhatsApp**: ${DEFAULT_BUSINESS_CONFIG.phoneDisplay} (https://wa.me/251944715995)`,
    `- **Email**: ${DEFAULT_BUSINESS_CONFIG.email}`,
    `- **Office Location**: ${DEFAULT_BUSINESS_CONFIG.officeAddress}`,
    `- **GPS Coordinates**: 9.024739, 38.8236771`,
    `- **Working Hours**: ${DEFAULT_BUSINESS_CONFIG.workingHours}`,
    `- **Google Business Profile**: ${DEFAULT_BUSINESS_CONFIG.googleBusinessProfileUrl} (4.8 ★ rating)`,
    `- **Pricing & Payments**: Custom quotes & invoices in Ethiopian Birr (ETB); accepted via Telebirr, CBE Birr, and local bank transfer.`,
    ``,
    `## Service Areas`,
    `- **Active Primary Coverage (Addis Ababa)**: ${addisNeighborhoods}`,
    `- **Planned Ethiopian Expansion Cities**: ${expansionCities}`,
    ``,
    `## 14 Service Categories`,
    ...SERVICE_CATEGORIES.map(
      (s) =>
        `- [${s.title} (${s.amharicTitle})](${base}/services/${s.slug}): ${s.shortDescription} [${s.executionScope === 'direct' ? 'Performed directly by Boldfix' : 'Managed with licensed partners where required'}]`,
    ),
    ``,
    `## Trusted Organizations & Clinics Served`,
    ...TRUSTED_CLIENTS.map((c) => `- ${c.name} (${c.sector})`),
    ``,
    `## Core Pages`,
    `- [Homepage](${base}/)`,
    `- [All Services](${base}/services)`,
    `- [How It Works](${base}/how-it-works)`,
    `- [Home Care Membership Plans](${base}/pricing)`,
    `- [Our Professionals](${base}/professionals)`,
    `- [Reviews & Before/After Projects](${base}/reviews)`,
    `- [Service Areas](${base}/service-areas)`,
    `- [Frequently Asked Questions](${base}/faqs)`,
    `- [Book a Service or Free Assessment](${base}/book)`,
    `- [Contact Us](${base}/contact)`,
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
      const loc = route === '/' ? `${base}/` : `${base}${route}`;
      const priority =
        route === '/' ? '1.0' : route === '/services' || route === '/book' ? '0.9' : '0.8';
      return [
        `  <url>`,
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>weekly</changefreq>`,
        `    <priority>${priority}</priority>`,
        `  </url>`,
      ].join('\n');
    })
    .join('\n');

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    urlNodes,
    `</urlset>`,
  ].join('\n');
}

export function buildRobotsTxt(siteUrl: string): string {
  const base = normalizeSiteUrl(siteUrl);
  return [
    `User-agent: *`,
    `Allow: /`,
    `Disallow: /portal`,
    `Disallow: /admin`,
    `Disallow: /login`,
    `Disallow: /register`,
    ``,
    `# Generative AI Search Crawlers (GEO)`,
    `User-agent: OAI-SearchBot`,
    `Allow: /`,
    `User-agent: PerplexityBot`,
    `Allow: /`,
    `User-agent: ClaudeBot`,
    `Allow: /`,
    `User-agent: Google-Extended`,
    `Allow: /`,
    ``,
    `Sitemap: ${base}/sitemap.xml`,
    ``,
  ].join('\n');
}

export function buildStaticSiteDataJson(): string {
  return JSON.stringify(
    {
      business: DEFAULT_BUSINESS_CONFIG,
      serviceAreas: DEFAULT_SERVICE_AREAS,
      membershipPlans: DEFAULT_MEMBERSHIP_PLANS,
      faqs: DEFAULT_FAQS,
      projectShowcases: DEFAULT_PROJECT_SHOWCASES,
      professionals: [],
      reviews: [],
    },
    null,
    2,
  );
}

export function buildPleskHtaccess(): string {
  return `# Boldfix Prerendered Static Hosting Rules for Plesk (Apache)
Options -Indexes
RewriteEngine On

# Serve static site configuration JSON cleanly on pure static Plesk hosting
RewriteRule ^api/public/site-data$ /site-data.json [L]

# Return clean 404 for unmounted API endpoints instead of returning index.html
RewriteRule ^api/ - [R=404,L]

# Preserve existing files, prerendered route directories, assets, sitemap.xml, robots.txt, llms.txt
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Fallback any dynamic SPA routes (/portal, /login, /register, /admin) to root index.html
RewriteRule ^ /index.html [L]

<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|jpg|jpeg|png|webp|svg|woff2)$">
    Header set Cache-Control "public, max-age=2592000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(html|xml|txt|json)$">
    Header set Cache-Control "public, max-age=300, must-revalidate"
  </FilesMatch>
</IfModule>
`;
}

export function buildHeadSeoBlock(route: string, siteUrl: string): string {
  const meta = getRouteSeoMeta(route, siteUrl);
  const schemas = buildRouteJsonLdList(route, siteUrl);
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
    meta.noindex
      ? `    <meta name="robots" content="noindex, follow" />`
      : `    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `    <meta name="geo.region" content="ET-AA" />`,
    `    <meta name="geo.placename" content="Addis Ababa, Ethiopia" />`,
    `    <meta name="geo.position" content="9.024739;38.8236771" />`,
    `    <meta name="ICBM" content="9.024739, 38.8236771" />`,
    `    <meta property="og:site_name" content="Boldfix Handyman Services" />`,
    `    <meta property="og:locale" content="en_ET" />`,
    `    <meta property="og:locale:alternate" content="am_ET" />`,
    `    <meta property="og:type" content="${meta.ogType}" />`,
    `    <meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
    schemaScripts,
  ];
  return lines.join('\n');
}

export function injectPrerenderedHtml(
  templateHtml: string,
  opts: { route: string; appHtml: string; siteUrl: string },
): string {
  const headBlock = buildHeadSeoBlock(opts.route, opts.siteUrl);
  let output = templateHtml;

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
