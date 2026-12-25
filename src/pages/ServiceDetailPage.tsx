import { useState } from 'react';
import { ArrowLeft, Check, ChevronDown, ShieldAlert, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { AppLink } from '../components/AppLink.tsx';
import { SafeImage } from '../components/SafeImage.tsx';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { language, t, amLocale, siteData } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service =
    SERVICE_CATEGORIES.find((s) => s.slug === slug) || SERVICE_CATEGORIES[0];
  const amCat =
    language === 'am' && amLocale ? amLocale.servicesAm[service.slug] : undefined;
  const title = language === 'am' ? service.amharicTitle : service.title;
  const shortDescription = amCat ? amCat.shortDescription : service.shortDescription;
  const fullDescription = amCat ? amCat.fullDescription : service.fullDescription;
  const executionScopeLabel = amCat ? amCat.executionScopeLabel : service.executionScopeLabel;
  const whatsIncluded = amCat ? amCat.whatsIncluded : service.whatsIncluded;
  const examples = amCat ? amCat.examples : service.examples;
  const typicalProblems = amCat ? amCat.typicalProblems : service.typicalProblems;
  const processSteps = amCat ? amCat.processSteps : service.processSteps;
  const faqs = amCat ? amCat.faqs : service.faqs;

  const related = SERVICE_CATEGORIES.filter((s) => service.relatedSlugs.includes(s.slug));

  const quickAnswerText =
    language === 'am'
      ? `ቦልድፊክስ በአዲስ አበባ (ቦሌ፣ ላምበረት፣ ኮተቤ፣ ሲኤምሲ፣ ገርጂ፣ ሳርቤት፣ ካዛንቺስ እና ሌሎች ሰፈሮች) ${title} አገልግሎት ይሰጣል። ${shortDescription} ለመመዝገብ በመስመር ላይ ጥያቄ ያስገቡ ወይም ${siteData.business.phoneDisplay} ይደውሉ — ስራ ከመጀመሩ በፊት ግልጽ የብር (ETB) ዋጋ ይቀርባል።`
      : `Boldfix provides ${title.toLowerCase()} across Addis Ababa (including Bole, Lamberet, Kotebe, CMC, Gerji, Sarbet, and Kazanchis). ${shortDescription} Request service online or call ${siteData.business.phoneDisplay} to receive a clear Ethiopian Birr (ETB) quote before work begins.`;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 lg:py-16 space-y-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#0F1B2D]/65">
        <AppLink to="/" className="hover:text-[#0F1B2D]">
          {t.serviceDetail.homeCrumb}
        </AppLink>
        <span aria-hidden="true">/</span>
        <AppLink to="/services/" className="hover:text-[#0F1B2D]">
          {t.serviceDetail.servicesCrumb}
        </AppLink>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F1B2D] font-medium">{title}</span>
      </nav>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {executionScopeLabel}
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.08] text-[#0F1B2D]">
            {title}
          </h1>

          {/* Short Factual Answer Block for Search & AI Answers */}
          <p className="rounded-xl bg-[#F3EFE6] border border-[#0F1B2D]/10 px-4 py-3.5 text-sm text-[#0F1B2D]/90 leading-relaxed">
            {quickAnswerText}
          </p>

          <p className="text-base sm:text-lg text-[#0F1B2D]/80 leading-relaxed">
            {fullDescription}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <AppLink
              to="/book/"
              prefill={{ serviceSlug: service.slug, serviceType: 'individual' }}
              className="px-6 py-3.5 rounded-full bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B] text-sm font-semibold transition-colors"
            >
              {t.serviceDetail.requestCta(title)}
            </AppLink>
            <AppLink
              to="/book/"
              prefill={{ serviceSlug: service.slug, serviceType: 'assessment' }}
              className="px-6 py-3.5 rounded-full border border-[#0B1F3A]/25 bg-white text-[#0B1F3A] hover:bg-[#F1EDE4] text-sm font-semibold transition-colors"
            >
              {t.serviceDetail.bookAssessment}
            </AppLink>
          </div>
        </div>
        <div className="lg:col-span-6">
          <SafeImage
            src={service.imageUrl}
            alt={title}
            className="rounded-3xl aspect-[4/3] w-full border border-[#0F1B2D]/10"
            width={800}
            height={600}
            priority
          />
        </div>
      </div>

      {/* Scope Clarity Notice */}
      <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 p-6 flex items-start gap-4">
        {service.executionScope === 'direct' ? (
          <Wrench className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
        )}
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-[#0F1B2D]">{t.serviceDetail.scopeTitle}</h2>
          <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">
            {service.executionScope === 'direct'
              ? t.serviceDetail.scopeDirectBody
              : t.serviceDetail.scopePartnerBody}
          </p>
        </div>
      </div>

      {/* Included & Typical Problems */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-white border border-[#0F1B2D]/10 p-7 space-y-4">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.serviceDetail.whatsIncluded}</h2>
          <ul className="space-y-3 text-sm text-[#0F1B2D]/80">
            {whatsIncluded.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-[#0F1B2D]/10">
            <h3 className="text-xs font-semibold text-[#0B1F3A] mb-2">
              {t.serviceDetail.commonTasks}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#0F1B2D]/75">
              {examples.map((ex) => (
                <li key={ex}>· {ex}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#0F1B2D]/10 p-7 space-y-4">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">
            {t.serviceDetail.typicalSituations}
          </h2>
          <ul className="space-y-3 text-sm text-[#0F1B2D]/80">
            {typicalProblems.map((prob) => (
              <li key={prob} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-[#B45309] mt-0.5" aria-hidden="true">
                  →
                </span>
                <span>{prob}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3-Step Service Process */}
      <div className="space-y-6">
        <h2 className="font-serif text-3xl text-[#0F1B2D]">{t.serviceDetail.howDelivered}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {processSteps.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 p-6 space-y-2"
            >
              <span className="font-mono text-xs text-[#B45309]">0{idx + 1}</span>
              <h3 className="font-serif text-xl text-[#0F1B2D]">{step.title}</h3>
              <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Service FAQs */}
      {faqs.length > 0 && (
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-serif text-3xl text-[#0F1B2D]">
            {t.serviceDetail.faqsTitle(title)}
          </h2>
          <div className="divide-y divide-[#0F1B2D]/12 border-y border-[#0F1B2D]/12">
            {faqs.map((faq, idx) => (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  aria-expanded={openFaq === idx}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-semibold text-base text-[#0F1B2D]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="mt-2.5 text-sm text-[#0F1B2D]/75 leading-relaxed">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Services */}
      <div className="space-y-6 pt-4 border-t border-[#0F1B2D]/10">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">
            {t.serviceDetail.relatedCategories}
          </h2>
          <AppLink
            to="/services/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.serviceDetail.backToAll}</span>
          </AppLink>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {related.map((rel) => {
            const relAm =
              language === 'am' && amLocale ? amLocale.servicesAm[rel.slug] : undefined;
            const relTitle = language === 'am' ? rel.amharicTitle : rel.title;
            const relDesc = relAm ? relAm.shortDescription : rel.shortDescription;
            return (
              <AppLink
                key={rel.slug}
                to={`/services/${rel.slug}/`}
                className="block text-left rounded-2xl bg-white border border-[#0F1B2D]/10 p-5 hover:border-[#0B1F3A]/40 transition-colors space-y-2"
              >
                <h3 className="font-serif text-xl text-[#0F1B2D]">{relTitle}</h3>
                <p className="text-xs text-[#0F1B2D]/70 line-clamp-2">{relDesc}</p>
              </AppLink>
            );
          })}
        </div>
      </div>
    </div>
  );
}
