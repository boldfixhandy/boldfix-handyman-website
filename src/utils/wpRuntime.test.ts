import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBrowserUrl,
  getInitialRoute,
  getWpHeaders,
  isHashRouting,
  isWordPressMode,
  localizeRoute,
  normalizeRoute,
  resolveApiUrl,
  resolveAssetUrl,
  stripLangPrefix,
  type BoldfixWpConfig,
} from './wpRuntime.ts';

const wpConfig: BoldfixWpConfig = {
  mode: 'wordpress',
  routing: 'hash',
  assetBaseUrl: 'https://boldfix.et/wp-content/plugins/boldfix-handyman/dist/',
  restBaseUrl: 'https://boldfix.et/wp-json/boldfix/v1/',
  nonce: 'wp_nonce_12345',
  initialRoute: '/services/',
  isWpAdmin: true,
};

test('isWordPressMode and isHashRouting detect WordPress runtime accurately', () => {
  assert.equal(isWordPressMode(null), false);
  assert.equal(isWordPressMode({ mode: 'standalone' }), false);
  assert.equal(isWordPressMode(wpConfig), true);
  assert.equal(isHashRouting(wpConfig), true);
  assert.equal(isHashRouting({ mode: 'wordpress', routing: 'history' }), false);
});

test('resolveAssetUrl rewrites local paths in WordPress mode and preserves data/http URLs', () => {
  assert.equal(
    resolveAssetUrl('/assets/aistudio/logo.jpg', null),
    '/assets/aistudio/logo.jpg',
  );
  assert.equal(
    resolveAssetUrl('/src/assets/images/boldfix_hero.jpg', wpConfig),
    'https://boldfix.et/wp-content/plugins/boldfix-handyman/dist/src/assets/images/boldfix_hero.jpg',
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/logo.jpg', wpConfig),
    'https://boldfix.et/wp-content/plugins/boldfix-handyman/dist/assets/aistudio/logo.jpg',
  );
  assert.equal(resolveAssetUrl('data:image/jpeg;base64,abc', wpConfig), 'data:image/jpeg;base64,abc');
  assert.equal(
    resolveAssetUrl('https://cdn.example.com/photo.jpg', wpConfig),
    'https://cdn.example.com/photo.jpg',
  );
});

test('resolveApiUrl maps Express /api routes to WordPress REST boldfix/v1 routes', () => {
  assert.equal(resolveApiUrl('/api/public/site-data', null), '/api/public/site-data');
  assert.equal(
    resolveApiUrl('/api/public/site-data', wpConfig),
    'https://boldfix.et/wp-json/boldfix/v1/public/site-data',
  );
  assert.equal(
    resolveApiUrl('/api/enquiries', wpConfig),
    'https://boldfix.et/wp-json/boldfix/v1/enquiries',
  );
  assert.equal(
    resolveApiUrl('/api/admin/config/business', {
      mode: 'wordpress',
      restBaseUrl: 'https://boldfix.et/?rest_route=/boldfix/v1',
    }),
    'https://boldfix.et/?rest_route=/boldfix/v1/admin/config/business',
  );
});

test('getWpHeaders injects X-WP-Nonce only in WordPress mode', () => {
  assert.deepEqual(getWpHeaders(null), {});
  assert.deepEqual(getWpHeaders(wpConfig), { 'X-WP-Nonce': 'wp_nonce_12345' });
});

test('normalizeRoute enforces trailing slashes on routes and leaves file paths alone', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('#/services/plumbing'), '/services/plumbing/');
  assert.equal(normalizeRoute('/services/plumbing/'), '/services/plumbing/');
  assert.equal(normalizeRoute('/site-data.json'), '/site-data.json');
  assert.equal(normalizeRoute('/services?tab=all'), '/services/');
});

test('stripLangPrefix and localizeRoute map between EN and /am/ routes accurately', () => {
  assert.deepEqual(stripLangPrefix('/'), { lang: 'en', baseRoute: '/' });
  assert.deepEqual(stripLangPrefix('/am/'), { lang: 'am', baseRoute: '/' });
  assert.deepEqual(stripLangPrefix('/am/services/plumbing'), {
    lang: 'am',
    baseRoute: '/services/plumbing/',
  });
  assert.equal(localizeRoute('/', 'am'), '/am/');
  assert.equal(localizeRoute('/services/plumbing', 'am'), '/am/services/plumbing/');
  assert.equal(localizeRoute('/am/services/plumbing/', 'en'), '/services/plumbing/');
});

test('getInitialRoute respects hash, shortcode attribute, wpConfig, and standalone pathname', () => {
  assert.equal(
    getInitialRoute({
      wpConfig,
      attrRoute: '/book',
      pathname: '/home-maintenance/',
      hash: '#/pricing',
    }),
    '/pricing/',
  );

  assert.equal(
    getInitialRoute({
      wpConfig,
      attrRoute: '/book',
      pathname: '/book-handyman/',
      hash: '',
    }),
    '/book/',
  );

  assert.equal(
    getInitialRoute({
      wpConfig: { mode: 'wordpress', routing: 'hash' },
      attrRoute: '',
      pathname: '/wordpress-page-slug/',
      hash: '',
    }),
    '/',
  );

  assert.equal(
    getInitialRoute({
      wpConfig: null,
      attrRoute: '',
      pathname: '/services/electrical',
      hash: '',
    }),
    '/services/electrical/',
  );
});

test('formatBrowserUrl builds trailing-slash history URLs in standalone and hash URLs in WordPress mode', () => {
  assert.equal(
    formatBrowserUrl('/services/plumbing', {
      hashRouting: false,
      pathname: '/',
      search: '',
    }),
    '/services/plumbing/',
  );
  assert.equal(
    formatBrowserUrl('/services/plumbing', {
      hashRouting: true,
      pathname: '/boldfix-home/',
      search: '?lang=am',
    }),
    '/boldfix-home/?lang=am#/services/plumbing/',
  );
});
