import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  DEFAULT_BUSINESS_CONFIG,
  DEFAULT_FAQS,
  DEFAULT_MEMBERSHIP_PLANS,
  DEFAULT_PROJECT_SHOWCASES,
  DEFAULT_REVIEWS,
  DEFAULT_SERVICE_AREAS,
  type SiteBusinessConfig,
} from '../data/defaultSiteConfig.ts';
import {
  EN_TRANSLATIONS,
  type LanguageCode,
  type SiteTranslations,
} from '../data/i18nEn.ts';
import type { AmharicLocaleBundle } from '../data/amharicLocale.ts';
import type {
  MembershipPlanConfig,
  ProjectShowcaseItem,
  ServiceAreaCity,
} from '../utils/boldfixLogic.ts';
import {
  formatBrowserUrl,
  getInitialRoute,
  getWpConfig,
  getWpHeaders,
  isHashRouting,
  isWordPressMode,
  localizeRoute,
  normalizeRoute,
  resolveApiUrl,
  stripLangPrefix,
} from '../utils/wpRuntime.ts';

export interface PublicProfessional {
  id: number;
  name: string;
  roleTitle: string;
  specialization: string;
  experienceLabel: string;
  skillsJson: string[];
  bio: string;
  photoUrl: string;
  status: string;
  isPublished: boolean;
}

export interface PublicReview {
  id: number;
  customerName: string;
  neighborhood: string;
  city: string;
  rating: number;
  content: string;
  serviceCategory: string;
  photoUrl: string;
  isVerified: boolean;
  published: boolean;
  createdAt: string;
}

export interface PublicSiteData {
  business: SiteBusinessConfig;
  serviceAreas: ServiceAreaCity[];
  membershipPlans: MembershipPlanConfig[];
  faqs: Array<{ category: string; question: string; answer: string }>;
  projectShowcases: ProjectShowcaseItem[];
  professionals: PublicProfessional[];
  reviews: PublicReview[];
}

export interface BookingPrefill {
  city?: string;
  neighborhood?: string;
  serviceSlug?: string;
  serviceType?: 'individual' | 'assessment' | 'membership' | 'project';
  planName?: string;
}

interface AppContextValue {
  currentPath: string;
  navigate: (path: string, prefill?: BookingPrefill) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: SiteTranslations;
  amLocale: AmharicLocaleBundle | null;
  siteData: PublicSiteData;
  siteDataLoaded: boolean;
  refreshSiteData: () => Promise<void>;
  authUser: User | null;
  authReady: boolean;
  isAdmin: boolean;
  bookingPrefill: BookingPrefill | null;
  clearBookingPrefill: () => void;
}

const DEFAULT_SITE_DATA: PublicSiteData = {
  business: DEFAULT_BUSINESS_CONFIG,
  serviceAreas: DEFAULT_SERVICE_AREAS,
  membershipPlans: DEFAULT_MEMBERSHIP_PLANS,
  faqs: DEFAULT_FAQS,
  projectShowcases: DEFAULT_PROJECT_SHOWCASES,
  professionals: [],
  reviews: DEFAULT_REVIEWS,
};

const APP_ROUTES = new Set(['/login/', '/register/', '/portal/', '/admin/']);

function isAppRoute(route: string): boolean {
  const { baseRoute } = stripLangPrefix(route);
  return APP_ROUTES.has(baseRoute);
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({
  children,
  initialRoute,
  initialAmLocale = null,
}: {
  children: React.ReactNode;
  initialRoute?: string;
  initialAmLocale?: AmharicLocaleBundle | null;
}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialRoute) return normalizeRoute(initialRoute);
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return '/';
    }
    const attrRoute = document
      .getElementById('boldfix-app')
      ?.getAttribute('data-initial-route');
    return getInitialRoute({
      wpConfig: getWpConfig(),
      attrRoute,
      pathname: window.location.pathname,
      hash: window.location.hash,
    });
  });

  const urlLang = stripLangPrefix(currentPath).lang;
  const [languageState, setLanguageState] = useState<LanguageCode>(() => urlLang);
  const language: LanguageCode = isAppRoute(currentPath) ? languageState : urlLang;

  const [siteData, setSiteData] = useState<PublicSiteData>(DEFAULT_SITE_DATA);
  const [siteDataLoaded, setSiteDataLoaded] = useState(false);
  const [amLocale, setAmLocale] = useState<AmharicLocaleBundle | null>(initialAmLocale);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const navigate = useCallback((path: string, prefill?: BookingPrefill) => {
    if (prefill) {
      setBookingPrefill(prefill);
    }
    const normalized = normalizeRoute(path);
    const hashRouting = isHashRouting();
    const targetUrl = formatBrowserUrl(normalized, {
      hashRouting,
      pathname: window.location.pathname,
      search: window.location.search,
    });
    const currentFull = hashRouting
      ? `${window.location.pathname}${window.location.search}${window.location.hash}`
      : `${window.location.pathname}${window.location.search}`;
    if (targetUrl !== currentFull) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      setLanguageState(lang);
      try {
        window.localStorage.setItem('boldfix_lang', lang);
      } catch {
        // Ignore storage failures
      }
      if (!isAppRoute(currentPath)) {
        const nextRoute = localizeRoute(currentPath, lang);
        if (nextRoute !== currentPath) {
          navigate(nextRoute);
        }
      }
    },
    [currentPath, navigate],
  );

  useEffect(() => {
    setLanguageState(urlLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [urlLang, language]);

  // Lazy-load the Amharic locale bundle only when visiting or switching to /am/
  useEffect(() => {
    if (language !== 'am' || amLocale) return;
    let cancelled = false;
    import('../data/amharicLocale.ts')
      .then((mod) => {
        if (!cancelled) {
          setAmLocale(mod.AMHARIC_LOCALE_BUNDLE);
        }
      })
      .catch(() => {
        // Keep English fallback gracefully if chunk temporarily fails
      });
    return () => {
      cancelled = true;
    };
  }, [language, amLocale]);

  const refreshSiteData = useCallback(async () => {
    try {
      const wpConfig = getWpConfig();
      const res = await fetch(resolveApiUrl('/api/public/site-data', wpConfig), {
        headers: getWpHeaders(wpConfig),
      });
      if (!res.ok) return;
      const json = (await res.json()) as Partial<PublicSiteData>;
      setSiteData({
        business: json.business || DEFAULT_BUSINESS_CONFIG,
        serviceAreas: json.serviceAreas?.length ? json.serviceAreas : DEFAULT_SERVICE_AREAS,
        membershipPlans: json.membershipPlans?.length
          ? json.membershipPlans
          : DEFAULT_MEMBERSHIP_PLANS,
        faqs: json.faqs?.length ? json.faqs : DEFAULT_FAQS,
        projectShowcases: Array.isArray(json.projectShowcases) ? json.projectShowcases : [],
        professionals: json.professionals || [],
        reviews: json.reviews?.length ? json.reviews : DEFAULT_REVIEWS,
      });
    } catch {
      // Keep default site config gracefully if network temporarily unavailable
    } finally {
      setSiteDataLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  // Lazy-load Firebase Auth ONLY on app routes or when a previous signed-in session flag exists
  useEffect(() => {
    const wpConfig = getWpConfig();
    if (isWordPressMode(wpConfig) && wpConfig?.isWpAdmin) {
      setIsAdmin(true);
    }
    let hasSessionHint = false;
    try {
      hasSessionHint = window.localStorage.getItem('boldfix_has_session') === '1';
    } catch {
      hasSessionHint = false;
    }

    const shouldLoadFirebase = isAppRoute(currentPath) || hasSessionHint;
    if (!shouldLoadFirebase) {
      setAuthReady(true);
      return;
    }

    let cancelled = false;
    let unsub: (() => void) | undefined;

    (async () => {
      try {
        const [{ onAuthStateChanged }, { auth, authFetch }] = await Promise.all([
          import('firebase/auth'),
          import('../lib/firebase.ts'),
        ]);
        if (cancelled || !auth) {
          if (!cancelled) setAuthReady(true);
          return;
        }
        unsub = onAuthStateChanged(auth, async (user) => {
          if (cancelled) return;
          setAuthUser(user);
          setAuthReady(true);
          try {
            if (user) {
              window.localStorage.setItem('boldfix_has_session', '1');
            } else {
              window.localStorage.removeItem('boldfix_has_session');
            }
          } catch {
            // Ignore storage failures
          }
          if (user) {
            try {
              const res = await authFetch('/api/portal/me');
              if (res.ok) {
                const data = (await res.json()) as {
                  user?: { role?: string; preferredLanguage?: string };
                };
                setIsAdmin(data.user?.role === 'admin' || Boolean(wpConfig?.isWpAdmin));
              }
            } catch {
              setIsAdmin(Boolean(wpConfig?.isWpAdmin));
            }
          } else {
            setIsAdmin(Boolean(wpConfig?.isWpAdmin));
          }
        });
      } catch {
        if (!cancelled) setAuthReady(true);
      }
    })();

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [currentPath]);

  useEffect(() => {
    const syncRoute = () => {
      const wpConfig = getWpConfig();
      const attrRoute = document
        .getElementById('boldfix-app')
        ?.getAttribute('data-initial-route');
      setCurrentPath(
        getInitialRoute({
          wpConfig,
          attrRoute,
          pathname: window.location.pathname,
          hash: window.location.hash,
        }),
      );
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const origin = window.location.origin;

    import('../utils/seo.ts')
      .then(({ buildRouteJsonLdList, getAlternateUrls, getRouteSeoMeta }) => {
        if (cancelled) return;
        const meta = getRouteSeoMeta(currentPath, origin);
        document.title = meta.title;

        const upsertMeta = (attr: 'name' | 'property', key: string, value: string) => {
          let tag = document.querySelector(`meta[${attr}="${key}"]`);
          if (!tag) {
            tag = document.createElement('meta');
            tag.setAttribute(attr, key);
            document.head.appendChild(tag);
          }
          tag.setAttribute('content', value);
        };

        upsertMeta('name', 'description', meta.description);
        upsertMeta(
          'name',
          'robots',
          meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
        );
        upsertMeta('property', 'og:locale', meta.lang === 'am' ? 'am_ET' : 'en_ET');
        upsertMeta('property', 'og:locale:alternate', meta.lang === 'am' ? 'en_ET' : 'am_ET');
        upsertMeta('property', 'og:title', meta.title);
        upsertMeta('property', 'og:description', meta.description);
        upsertMeta('property', 'og:url', meta.canonicalUrl);
        upsertMeta('property', 'og:image', meta.ogImage);
        upsertMeta('name', 'twitter:title', meta.title);
        upsertMeta('name', 'twitter:description', meta.description);
        upsertMeta('name', 'twitter:image', meta.ogImage);

        let canonicalLink = document.querySelector('link[rel="canonical"]');
        if (!canonicalLink) {
          canonicalLink = document.createElement('link');
          canonicalLink.setAttribute('rel', 'canonical');
          document.head.appendChild(canonicalLink);
        }
        canonicalLink.setAttribute('href', meta.canonicalUrl);

        // Sync reciprocal hreflang links for indexable public pages
        document
          .querySelectorAll('link[rel="alternate"][hreflang]')
          .forEach((node) => node.remove());
        if (!meta.noindex) {
          const alternates = getAlternateUrls(currentPath, origin);
          if (alternates) {
            for (const [hreflang, href] of [
              ['en', alternates.en],
              ['am', alternates.am],
              ['x-default', alternates.xDefault],
            ] as const) {
              const link = document.createElement('link');
              link.setAttribute('rel', 'alternate');
              link.setAttribute('hreflang', hreflang);
              link.setAttribute('href', href);
              document.head.appendChild(link);
            }
          }
        }

        const schemas = buildRouteJsonLdList(currentPath, origin);
        document
          .querySelectorAll('script[data-boldfix-jsonld="true"], #boldfix-route-jsonld')
          .forEach((node) => node.remove());
        for (const schema of schemas) {
          const scriptEl = document.createElement('script');
          scriptEl.setAttribute('type', 'application/ld+json');
          scriptEl.setAttribute('data-boldfix-jsonld', 'true');
          scriptEl.textContent = JSON.stringify(schema);
          document.head.appendChild(scriptEl);
        }
      })
      .catch(() => {
        // Static HTML already ships complete SEO metadata
      });

    return () => {
      cancelled = true;
    };
  }, [currentPath]);

  const clearBookingPrefill = useCallback(() => setBookingPrefill(null), []);

  const activeTranslations =
    language === 'am' && amLocale ? amLocale.translations : EN_TRANSLATIONS;

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        language,
        setLanguage,
        t: activeTranslations,
        amLocale,
        siteData,
        siteDataLoaded,
        refreshSiteData,
        authUser,
        authReady,
        isAdmin,
        bookingPrefill,
        clearBookingPrefill,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
