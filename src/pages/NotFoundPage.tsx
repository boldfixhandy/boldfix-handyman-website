import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { buildWhatsAppUrl } from '../utils/boldfixLogic.ts';
import { AppLink } from '../components/AppLink.tsx';

export function NotFoundPage() {
  const { language, siteData } = useApp();
  const { business } = siteData;
  const whatsappHref = buildWhatsAppUrl(business.whatsappNumber, {
    templatePrefix: business.whatsappDefaultMessage,
  });

  const isAm = language === 'am';

  return (
    <div className="max-w-[780px] mx-auto px-5 sm:px-8 py-20 lg:py-28 text-center space-y-6">
      <p className="font-mono text-sm font-semibold text-[#B45309]">404</p>
      <h1 className="font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-[#0F1B2D]">
        {isAm ? 'ገጹ አልተገኘም' : 'Page not found'}
      </h1>
      <p className="text-base text-[#0F1B2D]/75 max-w-xl mx-auto leading-relaxed">
        {isAm
          ? 'የሚፈልጉት ገጽ ተወስዷል፣ ተሰርዟል ወይም አድራሻው ትክክል አይደለም። ከታች ካሉት አገናኞች መቀጠል ይችላሉ።'
          : 'The page you requested could not be found. It may have moved or the link may be incorrect. Use the links below to find what you need.'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <AppLink
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white hover:bg-[#15325B] text-sm font-semibold transition-colors"
        >
          <span>{isAm ? 'ወደ መነሻ ገጽ ይመለሱ' : 'Return Home'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </AppLink>
        <AppLink
          to="/services/"
          className="px-6 py-3 rounded-full border border-[#0B1F3A]/25 bg-white text-[#0B1F3A] hover:bg-[#F1EDE4] text-sm font-semibold transition-colors"
        >
          {isAm ? 'ሁሉንም አገልግሎቶች ይመልከቱ' : 'Browse Services'}
        </AppLink>
        <AppLink
          to="/contact/"
          className="px-6 py-3 rounded-full border border-[#0F1B2D]/15 bg-white text-[#0F1B2D] hover:bg-[#F1EDE4] text-sm font-semibold transition-colors"
        >
          {isAm ? 'ያግኙን' : 'Contact Us'}
        </AppLink>
      </div>

      <div className="pt-6 border-t border-[#0F1B2D]/10 flex flex-wrap items-center justify-center gap-5 text-xs text-[#0F1B2D]/70">
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F3A] hover:underline"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        )}
        <a
          href={`tel:${business.whatsappNumber}`}
          className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F3A] hover:underline"
        >
          <Phone className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
          <span>{business.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
