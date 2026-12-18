import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFaqJsonLd,
  buildLlmsTxt,
  buildLocalBusinessJsonLd,
  buildPleskHtaccess,
  buildRobotsTxt,
  buildRouteJsonLdList,
  buildSitemapXml,
  getAllPrerenderRoutes,
  getRouteSeoMeta,
  injectPrerenderedHtml,
} from './seo.ts';

test('getAllPrerenderRoutes includes core pages and all 14 service detail routes', () => {
  const routes = getAllPrerenderRoutes();
  assert.ok(routes.includes('/'));
  assert.ok(routes.includes('/services'));
  assert.ok(routes.includes('/services/plumbing'));
  assert.ok(routes.includes('/services/tv-mounting-shelving'));
  assert.ok(routes.includes('/services/commercial-maintenance'));
  assert.equal(routes.length, 27);
});

test('getRouteSeoMeta builds canonical URLs, service-specific descriptions, and noindex flags', () => {
  const plumbing = getRouteSeoMeta('/services/plumbing', 'https://boldfix.et/');
  assert.equal(plumbing.canonicalUrl, 'https://boldfix.et/services/plumbing');
  assert.match(plumbing.title, /Plumbing in Addis Ababa/);
  assert.equal(plumbing.noindex, false);

  const portal = getRouteSeoMeta('/portal', 'https://boldfix.et');
  assert.equal(portal.noindex, true);
});

test('buildLocalBusinessJsonLd embeds Addis Ababa geo coordinates, hours, ETB payments, and 14 services', () => {
  const schema = buildLocalBusinessJsonLd('https://boldfix.et') as Record<string, unknown>;
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema['telephone'], '+251944715995');
  assert.equal(schema['currenciesAccepted'], 'ETB');

  const geo = schema['geo'] as Record<string, unknown>;
  assert.equal(geo['latitude'], 9.024739);
  assert.equal(geo['longitude'], 38.8236771);

  const catalog = schema['hasOfferCatalog'] as { itemListElement: unknown[] };
  assert.equal(catalog.itemListElement.length, 14);
});

test('buildRouteJsonLdList adds FAQPage on /faqs and Service + BreadcrumbList + FAQPage on /services/plumbing', () => {
  const homeSchemas = buildRouteJsonLdList('/', 'https://boldfix.et');
  assert.ok(homeSchemas.some((s) => s['@type'] === 'HomeAndConstructionBusiness'));
  assert.ok(homeSchemas.some((s) => s['@type'] === 'FAQPage'));

  const svcSchemas = buildRouteJsonLdList('/services/plumbing', 'https://boldfix.et');
  assert.ok(svcSchemas.some((s) => s['@type'] === 'Service'));
  assert.ok(svcSchemas.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(svcSchemas.some((s) => s['@type'] === 'FAQPage'));

  const faqSchema = buildFaqJsonLd([{ question: 'Q?', answer: 'A.' }]) as {
    '@type': string;
    mainEntity: unknown[];
  };
  assert.equal(faqSchema['@type'], 'FAQPage');
  assert.equal(faqSchema.mainEntity.length, 1);
});

test('buildLlmsTxt, buildSitemapXml, buildRobotsTxt, and buildPleskHtaccess generate complete GEO/SEO artifacts', () => {
  const llms = buildLlmsTxt('https://boldfix.et');
  assert.match(llms, /Boldfix Handyman Services/);
  assert.match(llms, /Bole \(Bole\)/);
  assert.match(llms, /Habitat for Humanity Ethiopia/);
  assert.match(llms, /https:\/\/boldfix\.et\/services\/tv-mounting-shelving/);

  const sitemap = buildSitemapXml('https://boldfix.et');
  assert.match(sitemap, /<loc>https:\/\/boldfix\.et\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/boldfix\.et\/services\/plumbing<\/loc>/);

  const robots = buildRobotsTxt('https://boldfix.et');
  assert.match(robots, /Disallow: \/portal/);
  assert.match(robots, /Sitemap: https:\/\/boldfix\.et\/sitemap\.xml/);

  const htaccess = buildPleskHtaccess();
  assert.match(htaccess, /RewriteEngine On/);
  assert.match(htaccess, /RewriteRule \^ \/index\.html \[L\]/);
});

test('injectPrerenderedHtml populates SEO head tags, JSON-LD, GEO tags, and root HTML cleanly', () => {
  const template = `<!doctype html><html><head><!-- BOLDFIX_SEO_HEAD_START --><title>Placeholder</title><!-- BOLDFIX_SEO_HEAD_END --></head><body><div id="root"></div></body></html>`;
  const result = injectPrerenderedHtml(template, {
    route: '/services/electrical',
    appHtml: '<div><h1>Electrical</h1></div>',
    siteUrl: 'https://boldfix.et',
  });
  assert.match(result, /<link rel="canonical" href="https:\/\/boldfix\.et\/services\/electrical" \/>/);
  assert.match(result, /<meta name="geo\.region" content="ET-AA" \/>/);
  assert.match(result, /"@type":"Service"/);
  assert.match(result, /<div id="root"><div><h1>Electrical<\/h1><\/div><\/div>/);
});
