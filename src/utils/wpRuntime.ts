export interface BoldfixWpConfig {
  mode?: 'wordpress' | 'standalone';
  routing?: 'hash' | 'history';
  assetBaseUrl?: string;
  restBaseUrl?: string;
  nonce?: string;
  initialRoute?: string;
  isWpAdmin?: boolean;
  adminEmail?: string;
  siteUrl?: string;
}

declare global {
  interface Window {
    __BOLDFIX_WP__?: BoldfixWpConfig;
  }
}

export function getWpConfig(): BoldfixWpConfig | null {
  if (typeof window === 'undefined') return null;
  return window.__BOLDFIX_WP__ ?? null;
}

export function isWordPressMode(config: BoldfixWpConfig | null = getWpConfig()): boolean {
  return config?.mode === 'wordpress';
}

export function isHashRouting(config: BoldfixWpConfig | null = getWpConfig()): boolean {
  return isWordPressMode(config) && config?.routing !== 'history';
}

export function normalizeRoute(route: string): string {
  const cleaned = route.trim().replace(/^#/, '');
  if (!cleaned) return '/';
  const [pathOnly] = cleaned.split(/[?#]/);
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const collapsed = withLeadingSlash.replace(/\/{2,}/g, '/');
  if (collapsed === '/') return '/';
  // Keep file paths (like /site-data.json) untouched
  const lastSegment = collapsed.split('/').filter(Boolean).pop() || '';
  if (lastSegment.includes('.')) {
    return collapsed;
  }
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

export function stripLangPrefix(route: string): { lang: 'en' | 'am'; baseRoute: string } {
  const normalized = normalizeRoute(route);
  if (normalized === '/am/') {
    return { lang: 'am', baseRoute: '/' };
  }
  if (normalized.startsWith('/am/')) {
    const rest = normalized.slice(3);
    return { lang: 'am', baseRoute: normalizeRoute(rest) };
  }
  return { lang: 'en', baseRoute: normalized };
}

export function localizeRoute(route: string, lang: 'en' | 'am'): string {
  const { baseRoute } = stripLangPrefix(route);
  if (lang === 'am') {
    return baseRoute === '/' ? '/am/' : `/am${baseRoute}`;
  }
  return baseRoute;
}

export function resolveAssetUrl(
  url: string | undefined,
  config: BoldfixWpConfig | null = getWpConfig(),
): string {
  if (!url) return '';
  if (
    url.startsWith('data:') ||
    url.startsWith('blob:') ||
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('//')
  ) {
    return url;
  }
  const base = config?.assetBaseUrl?.trim().replace(/\/+$/, '');
  if (!base) {
    return url;
  }
  const normalizedPath = url.replace(/^\/+/, '');
  return `${base}/${normalizedPath}`;
}

export function resolveApiUrl(
  path: string,
  config: BoldfixWpConfig | null = getWpConfig(),
): string {
  if (!isWordPressMode(config) || !config?.restBaseUrl) {
    return path;
  }
  const subPath = path.startsWith('/api') ? path.slice(4) : path;
  const normalizedSub = subPath.startsWith('/') ? subPath : `/${subPath}`;
  const base = config.restBaseUrl.trim().replace(/\/+$/, '');
  return `${base}${normalizedSub}`;
}

export function getWpHeaders(
  config: BoldfixWpConfig | null = getWpConfig(),
): Record<string, string> {
  if (isWordPressMode(config) && config?.nonce) {
    return { 'X-WP-Nonce': config.nonce };
  }
  return {};
}

export function getInitialRoute(opts: {
  wpConfig?: BoldfixWpConfig | null;
  attrRoute?: string | null;
  pathname?: string;
  hash?: string;
}): string {
  const { wpConfig = null, attrRoute, pathname = '/', hash = '' } = opts;

  if (hash && hash.startsWith('#/')) {
    return normalizeRoute(hash);
  }

  if (attrRoute && attrRoute.trim()) {
    return normalizeRoute(attrRoute);
  }

  if (wpConfig?.initialRoute && wpConfig.initialRoute.trim()) {
    return normalizeRoute(wpConfig.initialRoute);
  }

  if (isHashRouting(wpConfig)) {
    return '/';
  }

  return normalizeRoute(pathname || '/');
}

export function formatBrowserUrl(
  route: string,
  opts: { hashRouting: boolean; pathname?: string; search?: string },
): string {
  const normalized = normalizeRoute(route);
  const search = opts.search || '';
  if (opts.hashRouting) {
    const basePath = opts.pathname || '/';
    return `${basePath}${search}#${normalized}`;
  }
  return `${normalized}${search}`;
}
