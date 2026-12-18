import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, authFetch } from '../lib/firebase.ts';
import {
  DEFAULT_BUSINESS_CONFIG,
  DEFAULT_FAQS,
  DEFAULT_MEMBERSHIP_PLANS,
  DEFAULT_PROJECT_SHOWCASES,
  DEFAULT_SERVICE_AREAS,
  type SiteBusinessConfig,
} from '../data/defaultSiteConfig.ts';
import { TRANSLATIONS, type LanguageCode } from '../data/i18n.ts';
import type {
  MembershipPlanConfig,
  ProjectShowcaseItem,
  ServiceAreaCity,
} from '../utils/boldfixLogic.ts';
import { buildRouteJsonLdList, getRouteSeoMeta } from '../utils/seo.ts';
import {
  formatBrowserUrl,
  getInitialRoute,
  getWpConfig,
  getWpHeaders,
  isHashRouting,
  isWordPressMode,
  resolveApiUrl,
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
  t: (typeof TRANSLATIONS)['en'];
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
  reviews: [],
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({
  children,
  initialRoute,
}: {
  children: React.ReactNode;
  initialRoute?: string;
}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialRoute) return initialRoute;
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
  const [language, setLanguageState] = useState<LanguageCode>('en');
  const [siteData, setSiteData] = useState<PublicSiteData>(DEFAULT_SITE_DATA);
  const [siteDataLoaded, setSiteDataLoaded] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem('boldfix_lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    try {
      if (window.localStorage.getItem('boldfix_lang') === 'am') {
        setLanguageState('am');
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
        reviews: json.reviews || [],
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

  useEffect(() => {
    const wpConfig = getWpConfig();
    if (isWordPressMode(wpConfig) && wpConfig?.isWpAdmin) {
      setIsAdmin(true);
    }
    if (!auth) {
      setAuthReady(true);
      return;
    }

    const unsub = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      setAuthReady(true);
      if (user) {
        try {
          const res = await authFetch('/api/portal/me');
          if (res.ok) {
            const data = (await res.json()) as { user?: { role?: string; preferredLanguage?: string } };
            setIsAdmin(data.user?.role === 'admin' || Boolean(wpConfig?.isWpAdmin));
            if (data.user?.preferredLanguage === 'am') {
              setLanguage('am');
            }
          }
        } catch {
          setIsAdmin(Boolean(wpConfig?.isWpAdmin));
        }
      } else {
        setIsAdmin(Boolean(wpConfig?.isWpAdmin));
      }
    });
    return () => unsub();
  }, [setLanguage]);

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
    const origin = window.location.origin;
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
  }, [currentPath]);

  const navigate = useCallback((path: string, prefill?: BookingPrefill) => {
    if (prefill) {
      setBookingPrefill(prefill);
    }
    const normalized = path.startsWith('/') ? path : `/${path}`;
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

  const clearBookingPrefill = useCallback(() => setBookingPrefill(null), []);

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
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
