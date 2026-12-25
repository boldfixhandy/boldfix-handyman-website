import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { buildWhatsAppUrl } from '../utils/boldfixLogic.ts';
import {
  formatBrowserUrl,
  isHashRouting,
  localizeRoute,
  stripLangPrefix,
} from '../utils/wpRuntime.ts';
import { AppLink } from './AppLink.tsx';
import { BoldfixLogo } from './BoldfixLogo.tsx';

export function Navbar() {
  const { currentPath, language, setLanguage, t, authUser, siteData } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { baseRoute } = stripLangPrefix(currentPath);
  const isAppOnly = ['/login/', '/register/', '/portal/', '/admin/'].includes(baseRoute);
  const isNotFound = baseRoute === '/404/' || baseRoute.startsWith('/__');
  const nextLang = language === 'en' ? 'am' : 'en';
  const counterpartRoute = localizeRoute(isNotFound ? '/' : currentPath, nextLang);
  const hashRouting = typeof window !== 'undefined' ? isHashRouting() : false;
  const counterpartHref = formatBrowserUrl(counterpartRoute, {
    hashRouting,
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    search: '',
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const closeMenus = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  const whatsappHref = buildWhatsAppUrl(siteData.business.whatsappNumber, {
    templatePrefix: siteData.business.whatsappDefaultMessage,
  });

  return (
    <header className="sticky top-0 boldfix-sticky-header z-40 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1320px] mx-auto rounded-2xl transition-all duration-200 border ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#0B1F3A]/12 shadow-lg'
            : 'bg-white border-[#0B1F3A]/10 shadow-sm'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 h-14 sm:h-16"
        >
          {/* Zone 1: Official Boldfix Logo */}
          <AppLink
            to="/"
            onNavigate={closeMenus}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5820D] rounded-lg"
            aria-label="Boldfix Handyman Service Home"
          >
            <BoldfixLogo variant="on-light" />
          </AppLink>

          {/* Zone 2: Primary links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#0F1B2D]/85">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                  baseRoute.startsWith('/services/')
                    ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                    : ''
                }`}
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full mt-3 w-[560px] rounded-2xl bg-[#FFFFFF] text-[#0F1B2D] shadow-xl border border-[#0B1F3A]/12 p-5 z-50">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#0F1B2D]/10">
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {t.nav.categoriesTitle}
                      </p>
                      <p className="text-xs text-[#0F1B2D]/65">
                        {t.nav.categoriesSubtitle}
                      </p>
                    </div>
                    <AppLink
                      to="/services/"
                      onNavigate={closeMenus}
                      className="text-xs font-semibold text-[#B45309] hover:underline whitespace-nowrap"
                    >
                      {t.nav.viewAllCategories}
                    </AppLink>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <AppLink
                        key={cat.slug}
                        to={`/services/${cat.slug}/`}
                        onNavigate={closeMenus}
                        className="text-left px-3 py-2 rounded-lg text-xs font-medium text-[#0F1B2D]/85 hover:bg-[#F9F7F2] hover:text-[#0B1F3A] transition-colors"
                      >
                        {language === 'am' ? cat.amharicTitle : cat.title}
                      </AppLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <AppLink
              to="/how-it-works/"
              onNavigate={closeMenus}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                baseRoute === '/how-it-works/'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.howItWorks}
            </AppLink>
            <AppLink
              to="/pricing/"
              onNavigate={closeMenus}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                baseRoute === '/pricing/'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.membership}
            </AppLink>
            <AppLink
              to="/professionals/"
              onNavigate={closeMenus}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                baseRoute === '/professionals/'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.professionals}
            </AppLink>
            <AppLink
              to="/reviews/"
              onNavigate={closeMenus}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                baseRoute === '/reviews/'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.reviews}
            </AppLink>
            <AppLink
              to="/about/"
              onNavigate={closeMenus}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                baseRoute === '/about/'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.about}
            </AppLink>
          </div>

          {/* Zone 3: Language, Customer Login & Primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {isAppOnly ? (
              <button
                type="button"
                onClick={() => setLanguage(nextLang)}
                aria-label={t.nav.languageToggleLabel}
                className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0F1B2D]/80 hover:text-[#0B1F3A] hover:bg-[#F9F7F2] transition-colors whitespace-nowrap shrink-0"
              >
                {language === 'en' ? 'አማርኛ' : 'English'}
              </button>
            ) : (
              <a
                href={counterpartHref}
                hrefLang={nextLang}
                lang={nextLang}
                onClick={(e) => {
                  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  closeMenus();
                  setLanguage(nextLang);
                }}
                aria-label={t.nav.languageToggleLabel}
                className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0F1B2D]/80 hover:text-[#0B1F3A] hover:bg-[#F9F7F2] transition-colors whitespace-nowrap shrink-0"
              >
                {language === 'en' ? 'አማርኛ' : 'English'}
              </a>
            )}

            <AppLink
              to={authUser ? '/portal/' : '/login/'}
              preserveLang={false}
              onNavigate={closeMenus}
              className="hidden md:inline-flex items-center px-3 py-1.5 text-sm font-medium text-[#0F1B2D]/85 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0"
            >
              {authUser ? t.nav.portal : t.nav.login}
            </AppLink>

            <AppLink
              to="/book/"
              onNavigate={closeMenus}
              className="px-4 py-2 rounded-full bg-[#0B1F3A] text-white hover:bg-[#15325B] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.bookService}
            </AppLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0B1F3A] hover:bg-[#F9F7F2] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#0B1F3A]/10 px-4 py-4 space-y-2 text-[#0F1B2D] bg-white rounded-b-2xl">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: t.nav.services, path: '/services/' },
                { label: t.nav.howItWorks, path: '/how-it-works/' },
                { label: t.nav.membership, path: '/pricing/' },
                { label: t.nav.professionals, path: '/professionals/' },
                { label: t.nav.reviews, path: '/reviews/' },
                { label: t.nav.about, path: '/about/' },
                { label: t.nav.serviceAreas, path: '/service-areas/' },
                { label: t.nav.faqs, path: '/faqs/' },
                { label: t.nav.contact, path: '/contact/' },
                {
                  label: authUser ? t.nav.portal : t.nav.login,
                  path: authUser ? '/portal/' : '/login/',
                  preserveLang: false,
                },
              ].map((item) => (
                <AppLink
                  key={item.path}
                  to={item.path}
                  preserveLang={item.preserveLang !== false}
                  onNavigate={closeMenus}
                  className="flex items-center text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#F9F7F2] hover:text-[#0B1F3A] min-h-[44px]"
                >
                  {item.label}
                </AppLink>
              ))}
            </div>
            <div className="pt-2 border-t border-[#0B1F3A]/10 flex items-center justify-between gap-3">
              {isAppOnly ? (
                <button
                  type="button"
                  onClick={() => setLanguage(nextLang)}
                  className="px-3 py-2 rounded-lg text-xs font-medium bg-[#F9F7F2] text-[#0B1F3A] min-h-[44px]"
                >
                  {language === 'en' ? 'ቋንቋ: አማርኛ' : 'Language: English'}
                </button>
              ) : (
                <a
                  href={counterpartHref}
                  hrefLang={nextLang}
                  lang={nextLang}
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    closeMenus();
                    setLanguage(nextLang);
                  }}
                  className="inline-flex items-center px-3 py-2 rounded-lg text-xs font-medium bg-[#F9F7F2] text-[#0B1F3A] min-h-[44px]"
                >
                  {language === 'en' ? 'ቋንቋ: አማርኛ' : 'Language: English'}
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#F5820D] text-[#0B1F3A] min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
