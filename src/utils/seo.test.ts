import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFaqJsonLd,
  buildHeadSeoBlock,
  buildLlmsTxt,
  buildLocalBusinessJsonLd,
  buildPleskHtaccess,
  buildRobotsTxt,
  buildRouteJsonLdList,
  buildSitemapXml,
  buildStaticSiteDataJson,
  getAllPrerenderRoutes,
  getAlternateUrls,
  getRouteSeoMeta,
  injectPrerenderedHtml,
} from './seo.ts';

test('getAllPrerenderRoutes includes 27 English and 27 Amharic routes with trailing slashes', () => {
  const routes = getAllPrerenderRoutes();
  assert.ok(routes.includes('/'));
  assert.ok(routes.includes('/services/'));
  assert.ok(routes.includes('/services/plumbing/'));
  assert.ok(routes.includes('/am/'));
  assert.ok(routes.includes('/am/services/'));
  assert.ok(routes.includes('/am/services/plumbing/'));
  assert.ok(routes.includes('/am/services/commercial-maintenance/'));
  assert.equal(routes.length, 54);
  for (const r of routes) {
    assert.ok(r.endsWith('/'), `Expected trailing slash on route: ${r}`);
  }
});

test('getRouteSeoMeta enforces <=60 char titles, <=155 char descriptions, trailing slashes, and no 4.8 star claims', () => {
  for (const route of getAllPrerenderRoutes()) {
    const meta = getRouteSeoMeta(route, 'https://boldfix.et/');
    assert.ok(meta.canonicalUrl.endsWith('/'), `Expected trailing slash canonical: ${meta.canonicalUrl}`);
    assert.ok(
      meta.title.length <= 60,
      `Title too long (${meta.title.length} chars) on ${route}: ${meta.title}`,
    );
    assert.ok(
      meta.description.length <= 155,
      `Description too long (${meta.description.length} chars) on ${route}: ${meta.description}`,
    );
    assert.ok(!/4\.8/.test(meta.title), `Unexpected 4.8 rating in title on ${route}`);
    assert.ok(!/4\.8/.test(meta.description), `Unexpected 4.8 rating in description on ${route}`);
    assert.equal(meta.noindex, false);
  }

  const portal = getRouteSeoMeta('/portal/', 'https://boldfix.et');
  assert.equal(portal.noindex, true);

  const notFound = getRouteSeoMeta('/404/', 'https://boldfix.et');
  assert.equal(notFound.noindex, true);

  const amHome = getRouteSeoMeta('/am/', 'https://boldfix.et');
  assert.equal(amHome.lang, 'am');
  assert.equal(amHome.canonicalUrl, 'https://boldfix.et/am/');
});

test('getAlternateUrls returns reciprocal EN/AM/x-default URLs only for public indexable pages', () => {
  const alts = getAlternateUrls('/services/plumbing/', 'https://boldfix.et');
  assert.deepEqual(alts, {
    en: 'https://boldfix.et/services/plumbing/',
    am: 'https://boldfix.et/am/services/plumbing/',
    xDefault: 'https://boldfix.et/services/plumbing/',
  });

  const homeAlts = getAlternateUrls('/am/', 'https://boldfix.et');
  assert.deepEqual(homeAlts, {
    en: 'https://boldfix.et/',
    am: 'https://boldfix.et/am/',
    xDefault: 'https://boldfix.et/',
  });

  assert.equal(getAlternateUrls('/portal/', 'https://boldfix.et'), null);
  assert.equal(getAlternateUrls('/404/', 'https://boldfix.et'), null);
});

test('buildLocalBusinessJsonLd omits aggregateRating and review while keeping core business facts', () => {
  const schema = buildLocalBusinessJsonLd('https://boldfix.et') as Record<string, unknown>;
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema['telephone'], '+251944715995');
  assert.equal(schema['currenciesAccepted'], 'ETB');
  assert.equal('aggregateRating' in schema, false);
  assert.equal('review' in schema, false);

  const geo = schema['geo'] as Record<string, unknown>;
  assert.equal(geo['latitude'], 9.024739);
  assert.equal(geo['longitude'], 38.8236771);

  const catalog = schema['hasOfferCatalog'] as { itemListElement: Array<{ itemOffered: { url: string } }> };
  assert.equal(catalog.itemListElement.length, 14);
  for (const item of catalog.itemListElement) {
    assert.ok(item.itemOffered.url.endsWith('/'));
  }

  const amSchema = buildLocalBusinessJsonLd('https://boldfix.et', 'am') as Record<string, unknown>;
  assert.equal(amSchema['inLanguage'], 'am');
  assert.equal(amSchema['url'], 'https://boldfix.et/am/');
  assert.equal('aggregateRating' in amSchema, false);
  assert.equal('review' in amSchema, false);
});

test('buildRouteJsonLdList builds localized EN and AM structured data without ratings', () => {
  const homeSchemas = buildRouteJsonLdList('/', 'https://boldfix.et');
  assert.ok(homeSchemas.some((s) => s['@type'] === 'HomeAndConstructionBusiness'));
  assert.ok(homeSchemas.some((s) => s['@type'] === 'FAQPage'));

  const amSvcSchemas = buildRouteJsonLdList('/am/services/plumbing/', 'https://boldfix.et');
  const service = amSvcSchemas.find((s) => s['@type'] === 'Service') as Record<string, unknown>;
  assert.ok(service);
  assert.equal(service['inLanguage'], 'am');
  assert.equal(service['url'], 'https://boldfix.et/am/services/plumbing/');
  assert.ok(amSvcSchemas.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(amSvcSchemas.some((s) => s['@type'] === 'FAQPage'));

  assert.deepEqual(buildRouteJsonLdList('/404/', 'https://boldfix.et'), []);
  assert.deepEqual(buildRouteJsonLdList('/portal/', 'https://boldfix.et'), []);

  const faqSchema = buildFaqJsonLd([{ question: 'Q?', answer: 'A.' }]) as {
    '@type': string;
    mainEntity: unknown[];
  };
  assert.equal(faqSchema['@type'], 'FAQPage');
  assert.equal(faqSchema.mainEntity.length, 1);
});

test('buildLlmsTxt, buildSitemapXml, buildRobotsTxt, buildStaticSiteDataJson, and buildPleskHtaccess meet all SEO rules', () => {
  const llms = buildLlmsTxt('https://boldfix.et');
  assert.match(llms, /Boldfix Handyman Services/);
  assert.match(llms, /https:\/\/boldfix\.et\/services\/tv-mounting-shelving\//);
  assert.match(llms, /https:\/\/boldfix\.et\/am\//);
  assert.ok(!/4\.8/.test(llms));

  const sitemap = buildSitemapXml('https://boldfix.et');
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.match(sitemap, /<loc>https:\/\/boldfix\.et\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/boldfix\.et\/services\/plumbing\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/boldfix\.et\/am\/services\/plumbing\/<\/loc>/);
  assert.match(sitemap, /hreflang="am"/);
  assert.match(sitemap, /hreflang="x-default"/);

  const robots = buildRobotsTxt('https://boldfix.et');
  assert.match(robots, /Sitemap: https:\/\/boldfix\.et\/sitemap\.xml/);
  for (const agent of ['*', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    const blockStart = robots.indexOf(`User-agent: ${agent}`);
    assert.ok(blockStart >= 0, `Missing user-agent block for ${agent}`);
    const nextBlank = robots.indexOf('\n\n', blockStart);
    const block = robots.slice(blockStart, nextBlank > -1 ? nextBlank : undefined);
    for (const path of ['/login', '/register', '/portal', '/admin', '/api/']) {
      assert.ok(block.includes(`Disallow: ${path}`), `Missing Disallow: ${path} under ${agent}`);
    }
  }

  const siteData = buildStaticSiteDataJson();
  assert.ok(!/Configure\s+(Telebirr|CBE|ETB)/i.test(siteData));
  assert.ok(!/Admin Console/i.test(siteData));
  assert.ok(!/smsProviderStatus/i.test(siteData));

  const htaccess = buildPleskHtaccess();
  assert.match(htaccess, /ErrorDocument 404 \/404\.html/);
  assert.match(htaccess, /RewriteCond %\{HTTPS\} !=on/);
  assert.match(htaccess, /www\\\.boldfix\\\.et/);
  assert.match(htaccess, /\[R=301,L\]/);
  assert.match(htaccess, /\^\(login\|register\|portal\|admin\)\(\/\.\*\)\?\$ \/200\.html \[L\]/);
  assert.ok(!htaccess.includes('RewriteRule ^ /index.html [L]'));
  const imgCacheBlock = htaccess.match(/jpg\|jpeg\|png\|webp[\s\S]*?<\/FilesMatch>/)?.[0] || '';
  assert.ok(!/immutable/.test(imgCacheBlock), 'Unversioned images must not be marked immutable');
});

test('buildHeadSeoBlock preloads hero WebP only on / and /am/ and emits hreflang alternates', () => {
  const homeHead = buildHeadSeoBlock('/', 'https://boldfix.et');
  assert.match(homeHead, /rel="preload" as="image" type="image\/webp"/);
  assert.match(homeHead, /hreflang="am" href="https:\/\/boldfix\.et\/am\/"/);

  const amHomeHead = buildHeadSeoBlock('/am/', 'https://boldfix.et');
  assert.match(amHomeHead, /rel="preload" as="image" type="image\/webp"/);
  assert.match(amHomeHead, /og:locale" content="am_ET"/);

  const svcHead = buildHeadSeoBlock('/services/plumbing/', 'https://boldfix.et');
  assert.ok(!svcHead.includes('rel="preload" as="image"'));
  assert.match(svcHead, /hreflang="en" href="https:\/\/boldfix\.et\/services\/plumbing\/"/);
  assert.match(svcHead, /hreflang="am" href="https:\/\/boldfix\.et\/am\/services\/plumbing\/"/);
});

test('injectPrerenderedHtml sets lang="am" on Amharic routes and injects canonical + JSON-LD', () => {
  const template = `<!doctype html><html lang="en"><head><!-- BOLDFIX_SEO_HEAD_START --><title>Placeholder</title><!-- BOLDFIX_SEO_HEAD_END --></head><body><div id="root"></div></body></html>`;
  const result = injectPrerenderedHtml(template, {
    route: '/am/services/electrical/',
    appHtml: '<div><h1>ኤሌክትሪክ</h1></div>',
    siteUrl: 'https://boldfix.et',
  });
  assert.match(result, /<html lang="am">/);
  assert.match(result, /<link rel="canonical" href="https:\/\/boldfix\.et\/am\/services\/electrical\/" \/>/);
  assert.match(result, /<meta name="geo\.region" content="ET-AA" \/>/);
  assert.match(result, /"@type":"Service"/);
  assert.match(result, /<div id="root"><div><h1>ኤሌክትሪክ<\/h1><\/div><\/div>/);
});
