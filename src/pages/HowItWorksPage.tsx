import { Check, ClipboardList, FileCheck2, MessageSquare, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SafeImage } from '../components/SafeImage.tsx';

export function HowItWorksPage() {
  const { navigate, t } = useApp();
  const stepIcons = [ClipboardList, FileCheck2, UserCheck];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.howItWorksPage.eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
            {t.howItWorksPage.title}
          </h1>
          <p className="text-base sm:text-lg text-[#0F1B2D]/75 leading-relaxed">
            {t.howItWorksPage.sub}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/book', { serviceType: 'assessment' })}
              className="px-6 py-3.5 rounded-full bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B] text-sm font-semibold transition-colors"
            >
              {t.howItWorksPage.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => navigate('/pricing')}
              className="px-6 py-3.5 rounded-full border border-[#0B1F3A]/25 bg-white text-[#0B1F3A] hover:bg-[#F1EDE4] text-sm font-semibold transition-colors"
            >
              {t.howItWorksPage.secondaryCta}
            </button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <SafeImage
            src="/src/assets/images/boldfix_kitchen_hood_enhanced_1797455523829.jpg"
            alt="Boldfix technician in branded uniform carefully fitting a kitchen range hood"
            className="rounded-3xl aspect-[4/3] w-full border border-[#0F1B2D]/10"
            priority
          />
        </div>
      </div>

      {/* 3 Core Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.howItWorksPage.steps.map((item, idx) => {
          const Icon = stepIcons[idx] || ClipboardList;
          return (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-[#0F1B2D]/10 p-7 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-[#B45309]">{item.step}</span>
                <Icon className="w-5 h-5 text-[#0B1F3A]" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl text-[#0F1B2D]">{item.title}</h2>
              <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{item.detail}</p>
            </div>
          );
        })}
      </div>

      {/* Two Ways to Work With Us */}
      <div className="rounded-3xl bg-[#0B1F3A] text-[#F9F7F2] p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold text-[#F5820D]">{t.howItWorksPage.optATag}</p>
          <h2 className="font-serif text-3xl">{t.howItWorksPage.optATitle}</h2>
          <p className="text-sm text-[#F9F7F2]/80 leading-relaxed">{t.howItWorksPage.optABody}</p>
          <ul className="space-y-2 text-sm text-[#F9F7F2]/90">
            {t.howItWorksPage.optABullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#F5820D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-semibold text-[#F5820D]">{t.howItWorksPage.optBTag}</p>
          <h2 className="font-serif text-3xl">{t.howItWorksPage.optBTitle}</h2>
          <p className="text-sm text-[#F9F7F2]/80 leading-relaxed">{t.howItWorksPage.optBBody}</p>
          <ul className="space-y-2 text-sm text-[#F9F7F2]/90">
            {t.howItWorksPage.optBBullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#F5820D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MessageSquare className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-[#0F1B2D]">{t.howItWorksPage.bottomTitle}</h3>
            <p className="text-sm text-[#0F1B2D]/70">{t.howItWorksPage.bottomSub}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold whitespace-nowrap"
        >
          {t.howItWorksPage.bottomBtn}
        </button>
      </div>
    </div>
  );
}
