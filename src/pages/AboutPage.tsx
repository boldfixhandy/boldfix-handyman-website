import { useApp } from '../context/AppContext.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { TrustedClientsSection } from '../components/TrustedClientsSection.tsx';

export function AboutPage() {
  const { navigate, t } = useApp();

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.aboutPage.eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
            {t.aboutPage.title}
          </h1>
          <p className="text-base sm:text-lg text-[#0F1B2D]/75 leading-relaxed">{t.aboutPage.sub}</p>
        </div>
        <div className="lg:col-span-6">
          <SafeImage
            src="/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg"
            alt="Boldfix craftsmen sanding and refinishing solid wood kitchen cabinet doors"
            className="rounded-3xl aspect-[4/3] w-full border border-[#0F1B2D]/10"
            priority
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.aboutPage.cards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl bg-white border border-[#0F1B2D]/10 p-7 space-y-3"
          >
            <h2 className="font-serif text-2xl text-[#0F1B2D]">{card.title}</h2>
            <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>

      <TrustedClientsSection compact />

      <div className="rounded-3xl bg-[#0B1F3A] text-[#F9F7F2] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-serif text-3xl">{t.aboutPage.ctaTitle}</h2>
          <p className="text-sm text-[#F9F7F2]/80">{t.aboutPage.ctaSub}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/book', { serviceType: 'assessment' })}
          className="px-6 py-3.5 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-sm font-semibold shrink-0"
        >
          {t.aboutPage.ctaBtn}
        </button>
      </div>
    </div>
  );
}
