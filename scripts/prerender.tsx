import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { renderRouteHtml } from '../src/ssr-entry.tsx';
import {
  buildLlmsTxt,
  buildPleskHtaccess,
  buildRobotsTxt,
  buildSitemapXml,
  buildStaticSiteDataJson,
  getAllPrerenderRoutes,
  injectPrerenderedHtml,
  normalizeSiteUrl,
} from '../src/utils/seo.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, process.env['VITE_WP_OUT_DIR'] || 'dist');

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing Vite build output at ${templatePath}. Run vite build first.`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const siteUrl = normalizeSiteUrl(
    process.env['SITE_URL'] || process.env['VITE_SITE_URL'],
  );
  const routes = getAllPrerenderRoutes();

  // Save un-prerendered noindex shell strictly for dynamic app routes (/login, /register, /portal, /admin)
  const spaFallbackHtml = injectPrerenderedHtml(templateHtml, {
    route: '/login/',
    appHtml: '',
    siteUrl,
  });
  fs.writeFileSync(path.join(DIST_DIR, '200.html'), spaFallbackHtml, 'utf-8');

  // Render real 404 page HTML with noindex for Apache ErrorDocument 404 /404.html
  const notFoundAppHtml = renderRouteHtml('/__not-found__/');
  const notFoundHtml = injectPrerenderedHtml(templateHtml, {
    route: '/404/',
    appHtml: notFoundAppHtml,
    siteUrl,
  });
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

  for (const route of routes) {
    const appHtml = renderRouteHtml(route);
    const fullHtml = injectPrerenderedHtml(templateHtml, {
      route,
      appHtml,
      siteUrl,
    });

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\/+|\/+$/g, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf-8');
  }

  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(siteUrl, routes), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), buildLlmsTxt(siteUrl), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'site-data.json'), buildStaticSiteDataJson(), 'utf-8');
  fs.writeFileSync(
    path.join(DIST_DIR, '.htaccess'),
    buildPleskHtaccess({ nodeBackend: process.env['PLESK_NODE_BACKEND'] === 'true' }),
    'utf-8',
  );

  console.log(
    `Prerendered ${routes.length} static SEO/GEO routes (EN + AM) + 200.html, 404.html, sitemap.xml, robots.txt, llms.txt, site-data.json, and Plesk .htaccess in ${DIST_DIR}`,
  );
}

main().catch((err) => {
  console.error('Prerender build failed:', err);
  process.exit(1);
});
