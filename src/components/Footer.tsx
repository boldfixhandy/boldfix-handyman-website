import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { buildWhatsAppUrl } from '../utils/boldfixLogic.ts';
import { AppLink } from './AppLink.tsx';
import { BoldfixLogo } from './BoldfixLogo.tsx';

export function Footer() {
  const { siteData, authUser, isAdmin, language, t } = useApp();
  const { business } = siteData;

  const whatsappHref = buildWhatsAppUrl(business.whatsappNumber, {
    templatePrefix: business.whatsappDefaultMessage,
  });

  const localizedTagline =
    language === 'am'
      ? `${t.hero.tagline.split(' · ')[0]} — ${t.hero.headline}`
      : business.tagline;

  const displayAddress =
    language === 'am'
      ? 'ወሰን መንገድ፣ ላምበረት፣ አዲስ አበባ 1000፣ ኢትዮጵያ (2RFF+VF)'
      : business.officeAddress;

  const displayHours =
    language === 'am'
      ? 'ሰኞ – ቅዳሜ · ከጠዋቱ 2:30 – ከሰዓት 11:30 (የኢትዮጵያ ሰዓት አቆጣጠር) / 8:30 AM – 5:30 PM EAT'
      : business.workingHours;

  return (
    <footer className="bg-[#0B1F3A] text-[#F9F7F2] border-t border-[#F9F7F2]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <AppLink to="/" aria-label="Boldfix Home" className="inline-block">
              <BoldfixLogo variant="light" />
            </AppLink>
            <p className="text-sm text-[#F9F7F2]/80 leading-relaxed max-w-sm">
              {localizedTagline} {t.footer.taglineDesc}
            </p>
            <div className="space-y-2.5 text-sm text-[#F9F7F2]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#F5820D] shrink-0" aria-hidden="true" />
                <span>{displayAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F5820D] shrink-0" aria-hidden="true" />
                <a href={`tel:${business.whatsappNumber}`} className="hover:underline">
                  {business.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F5820D] shrink-0" aria-hidden="true" />
                <a href={`mailto:${business.email}`} className="hover:underline">
                  {business.email}
                </a>
              </div>
              {whatsappHref && (
                <div className="pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9F7F2]/10 hover:bg-[#F9F7F2]/20 text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F5820D]" aria-hidden="true" />
                    <span>{t.footer.whatsappCta}</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#F5820D]">
              {t.footer.servicesCol}
            </h3>
            <ul className="space-y-2 text-sm text-[#F9F7F2]/80">
              {SERVICE_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.slug}>
                  <AppLink
                    to={`/services/${cat.slug}/`}
                    className="hover:text-white text-left transition-colors"
                  >
                    {language === 'am' ? cat.amharicTitle : cat.title}
                  </AppLink>
                </li>
              ))}
              <li>
                <AppLink
                  to="/services/"
                  className="text-[#F5820D] hover:underline font-medium"
                >
                  {t.footer.exploreAll}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#F5820D]">
              {t.footer.companyCol}
            </h3>
            <ul className="space-y-2 text-sm text-[#F9F7F2]/80">
              {[
                { label: t.footer.howItWorks, path: '/how-it-works/' },
                { label: t.footer.membershipPricing, path: '/pricing/' },
                { label: t.footer.professionals, path: '/professionals/' },
                { label: t.footer.reviews, path: '/reviews/' },
                { label: t.footer.about, path: '/about/' },
                { label: t.footer.serviceAreas, path: '/service-areas/' },
                { label: t.footer.faqs, path: '/faqs/' },
                { label: t.footer.contact, path: '/contact/' },
              ].map((item) => (
                <li key={item.path}>
                  <AppLink to={item.path} className="hover:text-white transition-colors">
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Portal & Areas */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#F5820D]">
              {t.footer.accountCol}
            </h3>
            <ul className="space-y-2 text-sm text-[#F9F7F2]/80">
              <li>
                <AppLink to="/book/" className="hover:text-white transition-colors">
                  {t.footer.bookService}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to={authUser ? '/portal/' : '/login/'}
                  preserveLang={false}
                  className="hover:text-white transition-colors"
                >
                  {authUser ? t.footer.portal : t.footer.login}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/register/"
                  preserveLang={false}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.register}
                </AppLink>
              </li>
              {isAdmin && (
                <li>
                  <AppLink
                    to="/admin/"
                    preserveLang={false}
                    className="text-[#F5820D] hover:underline font-medium"
                  >
                    {t.footer.adminConsole}
                  </AppLink>
                </li>
              )}
              <li className="pt-2">
                <AppLink to="/privacy/" className="hover:text-white transition-colors">
                  {t.footer.privacy}
                </AppLink>
              </li>
              <li>
                <AppLink to="/terms/" className="hover:text-white transition-colors">
                  {t.footer.terms}
                </AppLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F9F7F2]/65">
          <p>
            © {new Date().getFullYear()} {business.companyName} ·{' '}
            {language === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia'} ·{' '}
            {displayHours}
          </p>
          <p>{t.footer.currencyTimezone}</p>
        </div>
      </div>
    </footer>
  );
}
