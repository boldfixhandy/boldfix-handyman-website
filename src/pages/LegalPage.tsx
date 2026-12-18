import { useApp } from '../context/AppContext.tsx';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const { siteData, t } = useApp();
  const { business } = siteData;

  const paragraphs =
    type === 'privacy'
      ? t.legalPage.privacyParagraphs(business.companyName, business.email)
      : t.legalPage.termsParagraphs;

  return (
    <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-6">
      <p className="text-xs font-semibold text-[#B45309]">
        {type === 'privacy' ? t.legalPage.privacyEyebrow : t.legalPage.termsEyebrow}
      </p>
      <h1 className="font-serif text-4xl text-[#0F1B2D]">
        {type === 'privacy' ? t.legalPage.privacyTitle : t.legalPage.termsTitle}
      </h1>
      <div className="space-y-4 text-sm sm:text-base text-[#0F1B2D]/80 leading-relaxed">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}
