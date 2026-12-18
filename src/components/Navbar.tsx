import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { buildWhatsAppUrl } from '../utils/boldfixLogic.ts';
import { BoldfixLogo } from './BoldfixLogo.tsx';

export function Navbar() {
  const { currentPath, navigate, language, setLanguage, t, authUser, siteData } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const handleNav = (path: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(path);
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
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5820D] rounded-lg"
            aria-label="Boldfix Handyman Service Home"
          >
            <BoldfixLogo variant="on-light" />
          </button>

          {/* Zone 2: Primary links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#0F1B2D]/85">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                  currentPath.startsWith('/services')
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
                    <button
                      type="button"
                      onClick={() => handleNav('/services')}
                      className="text-xs font-semibold text-[#B45309] hover:underline whitespace-nowrap"
                    >
                      {t.nav.viewAllCategories}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleNav(`/services/${cat.slug}`)}
                        className="text-left px-3 py-2 rounded-lg text-xs font-medium text-[#0F1B2D]/85 hover:bg-[#F9F7F2] hover:text-[#0B1F3A] transition-colors"
                      >
                        {language === 'am' ? cat.amharicTitle : cat.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('/how-it-works')}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/how-it-works'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.howItWorks}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/pricing')}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/pricing'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.membership}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/professionals')}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/professionals'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.professionals}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/reviews')}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/reviews'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.reviews}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/about')}
              className={`py-1.5 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/about'
                  ? 'text-[#0B1F3A] font-semibold underline decoration-[#F5820D] decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              {t.nav.about}
            </button>
          </div>

          {/* Zone 3: Language, Customer Login & Primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              aria-label={t.nav.languageToggleLabel}
              className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0F1B2D]/80 hover:text-[#0B1F3A] hover:bg-[#F9F7F2] transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'en' ? 'አማርኛ' : 'English'}
            </button>

            <button
              type="button"
              onClick={() => handleNav(authUser ? '/portal' : '/login')}
              className="hidden md:inline-flex items-center px-3 py-1.5 text-sm font-medium text-[#0F1B2D]/85 hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0"
            >
              {authUser ? t.nav.portal : t.nav.login}
            </button>

            <button
              type="button"
              onClick={() => handleNav('/book')}
              className="px-4 py-2 rounded-full bg-[#0B1F3A] text-white hover:bg-[#15325B] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.bookService}
            </button>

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
                { label: t.nav.services, path: '/services' },
                { label: t.nav.howItWorks, path: '/how-it-works' },
                { label: t.nav.membership, path: '/pricing' },
                { label: t.nav.professionals, path: '/professionals' },
                { label: t.nav.reviews, path: '/reviews' },
                { label: t.nav.about, path: '/about' },
                { label: t.nav.serviceAreas, path: '/service-areas' },
                { label: t.nav.faqs, path: '/faqs' },
                { label: t.nav.contact, path: '/contact' },
                { label: authUser ? t.nav.portal : t.nav.login, path: authUser ? '/portal' : '/login' },
              ].map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#F9F7F2] hover:text-[#0B1F3A] min-h-[44px]"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-[#0B1F3A]/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
                className="px-3 py-2 rounded-lg text-xs font-medium bg-[#F9F7F2] text-[#0B1F3A] min-h-[44px]"
              >
                {language === 'en' ? 'ቋንቋ: አማርኛ' : 'Language: English'}
              </button>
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
