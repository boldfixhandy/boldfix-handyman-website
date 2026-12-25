import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  Headphones,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { MARQUEE_TASKS, SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { buildWhatsAppUrl } from '../utils/boldfixLogic.ts';
import { ProjectShowcaseSection } from '../components/ProjectShowcaseSection.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { TrustedClientsSection } from '../components/TrustedClientsSection.tsx';
import { AppLink } from '../components/AppLink.tsx';

export function HomePage() {
  const { language, t, amLocale, siteData } = useApp();
  const { business, reviews } = siteData;

  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const servicesScrollRef = useRef<HTMLDivElement>(null);

  const scrollServices = (dir: 'prev' | 'next') => {
    if (!servicesScrollRef.current) return;
    const offset = dir === 'next' ? 380 : -380;
    servicesScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsAppUrl(business.whatsappNumber, {
    templatePrefix: business.whatsappDefaultMessage,
  });

  const trustIcons = [UserCheck, ClipboardCheck, SlidersHorizontal, Headphones, ShieldCheck];
  const marqueeList =
    language === 'am' && amLocale ? amLocale.marqueeAm : MARQUEE_TASKS;
  const featuredReviews = reviews.filter((r) => r.content.trim().length > 0);
  const currentReview =
    featuredReviews.length > 0 ? featuredReviews[activeReviewIndex % featuredReviews.length] : null;

  return (
    <div className="space-y-0">
      {/* SECTION 2: HERO */}
      <section className="relative w-full bg-[#0B1F3A] overflow-hidden min-h-[560px] lg:min-h-[620px] flex items-end lg:items-center">
        {/* Integrated Background Photo Layer */}
        <div
          className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[56%] xl:w-[52%] xl:max-w-[820px] pointer-events-none"
          aria-hidden="true"
        >
          <SafeImage
            src="/assets/aistudio/photo_18_2026-12-17_00-04-15_d58d800a.jpg"
            alt="Boldfix technician in branded orange polo using a cordless drill to repair a wooden door frame inside an Addis Ababa home"
            width={576}
            height={1280}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="w-full h-full"
            imgClassName="object-[center_36%] lg:object-[center_36%]"
            priority
          />
          {/* Desktop horizontal blend fading photo cleanly into dark navy text canvas */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/45 via-30% to-transparent" />
          {/* Mobile vertical scrim keeping upper photo visible while grounding lower text */}
          <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/88 via-62% to-[#0B1F3A]/35" />
        </div>

        {/* Foreground Accessible Hero Copy */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-36 pb-10 sm:pt-44 sm:pb-12 lg:py-16">
          <div className="max-w-[580px] space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#F5820D]">
                {t.hero.tagline}
              </p>

              <h1 className="font-serif text-[clamp(2.1rem,3.9vw,3.45rem)] leading-[1.08] tracking-tight text-[#F9F7F2] font-medium text-balance">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-[17px] text-[#F9F7F2]/85 leading-relaxed max-w-[52ch]">
                {t.hero.supporting}
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <AppLink
                to="/book/"
                prefill={{ serviceType: 'individual' }}
                className="px-6 py-3 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.primaryCta}
              </AppLink>
              <AppLink
                to="/services/"
                className="inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-[#F9F7F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#F5820D]" aria-hidden="true" />
              </AppLink>
            </div>

            {/* Above-the-fold clickable service shortcuts */}
            <div className="pt-4 border-t border-white/15 space-y-2.5">
              <p className="text-xs font-medium text-[#F9F7F2]/70">{t.hero.quickServicesLabel}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {t.hero.quickServices.map((item) => (
                  <AppLink
                    key={item.slug}
                    to={`/services/${item.slug}/`}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/18 hover:bg-white/18 hover:border-white/35 text-left text-xs sm:text-[13px] font-semibold text-[#F9F7F2] transition-colors whitespace-nowrap"
                  >
                    <span className="truncate">{item.label}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#F5820D] shrink-0"
                      aria-hidden="true"
                    />
                  </AppLink>
                ))}
              </div>
            </div>

            {/* Honest Trust Line */}
            <p className="text-xs text-[#F9F7F2]/75 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2 gap-y-0.5">
              <span>
                {reviews.length > 0
                  ? t.hero.publishedReviewsLabel(reviews.length)
                  : t.hero.trustNote}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span>{t.hero.quotesBillingEtb}</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST AND CREDIBILITY STRIP */}
      <section className="border-y border-[#0F1B2D]/10 bg-[#F3EFE6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {t.home.trustStrip.map((item, idx) => {
              const Icon = trustIcons[idx] || ShieldCheck;
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5 stroke-[1.75]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F1B2D]">{item.label}</p>
                    <p className="text-xs text-[#0F1B2D]/65">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUSTED ORGANIZATIONS & CLINICS */}
      <div className="border-b border-[#0F1B2D]/10 bg-[#F9F7F2] py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <TrustedClientsSection compact />
        </div>
      </div>

      {/* SECTION 4: SERVICES CATALOGUE & MARQUEE */}
      <section className="py-12 lg:py-16 space-y-8 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#B45309]">
              {t.home.servicesEyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] text-[#0F1B2D] text-balance">
              {t.sections.servicesTitle}
            </h2>
            <p className="text-base text-[#0F1B2D]/75">{t.home.servicesSub}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollServices('prev')}
              aria-label="Scroll services left"
              className="w-11 h-11 rounded-full border border-[#0F1B2D]/20 bg-white flex items-center justify-center hover:bg-[#F1EDE4] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollServices('next')}
              aria-label="Scroll services right"
              className="w-11 h-11 rounded-full border border-[#0F1B2D]/20 bg-white flex items-center justify-center hover:bg-[#F1EDE4] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Continuous Task Marquee */}
        <div className="border-y border-[#0F1B2D]/10 bg-[#F3EFE6] py-3.5 overflow-hidden">
          <div className="flex w-max animate-boldfix-marquee gap-8 text-sm font-medium text-[#0B1F3A]/85">
            {[...marqueeList, ...marqueeList].map((task, idx) => (
              <span key={`${task}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                <Wrench className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                <span>{task}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Scrollable Service Cards */}
        <div
          ref={servicesScrollRef}
          className="flex gap-5 overflow-x-auto px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))] pb-4 snap-x snap-mandatory"
        >
          {SERVICE_CATEGORIES.map((service) => {
            const amCat =
              language === 'am' && amLocale ? amLocale.servicesAm[service.slug] : undefined;
            const title = language === 'am' ? service.amharicTitle : service.title;
            const shortDesc = amCat ? amCat.shortDescription : service.shortDescription;
            const examples = amCat ? amCat.examples : service.examples;
            return (
              <article
                key={service.slug}
                className="snap-start shrink-0 w-[300px] sm:w-[330px] rounded-2xl bg-white border border-[#0F1B2D]/10 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <SafeImage
                    src={service.imageUrl}
                    alt={title}
                    width={640}
                    height={480}
                    sizes="(min-width: 640px) 330px, 300px"
                    className="aspect-[4/3] w-full"
                  />
                  <div className="p-5 space-y-3">
                    <p className="text-[11px] font-medium text-[#0B1F3A]/70">
                      {service.executionScope === 'direct'
                        ? t.home.directBadge
                        : t.home.partnerBadge}
                    </p>
                    <h3 className="font-serif text-xl font-medium text-[#0F1B2D]">{title}</h3>
                    <p className="text-sm text-[#0F1B2D]/75 leading-relaxed line-clamp-3">
                      {shortDesc}
                    </p>
                    <ul className="space-y-1 pt-1 text-xs text-[#0F1B2D]/70">
                      {examples.slice(0, 2).map((ex) => (
                        <li key={ex} className="flex items-start gap-1.5">
                          <span aria-hidden="true">·</span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-[#0F1B2D]/8">
                  <AppLink
                    to={`/services/${service.slug}/`}
                    className="text-xs font-semibold text-[#0B1F3A] hover:underline whitespace-nowrap"
                  >
                    {t.home.viewDetails}
                  </AppLink>
                  <AppLink
                    to="/book/"
                    prefill={{
                      serviceSlug: service.slug,
                      serviceType: 'individual',
                    }}
                    className="px-3.5 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B] transition-colors whitespace-nowrap"
                  >
                    {t.home.requestService}
                  </AppLink>
                </div>
              </article>
            );
          })}
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <AppLink
            to="/services/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0B1F3A]/25 bg-white text-sm font-semibold text-[#0B1F3A] hover:bg-[#F1EDE4] transition-colors"
          >
            <span>{t.home.browseAll14}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
        </div>
      </section>

      {/* SECTION 5: HOW IT WORKS + DIRECT LINKS TO DEDICATED PAGES */}
      <section className="bg-[#0B1F3A] text-[#F9F7F2] py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#F5820D]">
                {t.home.howEyebrow}
              </p>
              <h2 className="font-serif text-[clamp(1.8rem,3.1vw,2.6rem)] leading-[1.12] text-balance">
                {t.sections.howItWorksTitle}
              </h2>
            </div>
            <AppLink
              to="/book/"
              prefill={{ serviceType: 'assessment' }}
              className="px-6 py-3 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              {t.howItWorksPage.primaryCta}
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-white/15 py-6">
            {t.home.howSteps.map((step) => (
              <div key={step.num} className="space-y-2">
                <span className="font-mono text-xs text-[#F5820D] tabular-nums">{step.num}</span>
                <h3 className="font-serif text-xl leading-snug text-white">{step.title}</h3>
                <p className="text-sm text-[#F9F7F2]/80 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold">
            {[
              { path: '/how-it-works/', label: t.nav.howItWorks },
              { path: '/pricing/', label: t.nav.membership },
              { path: '/professionals/', label: t.nav.professionals },
              { path: '/service-areas/', label: t.nav.serviceAreas },
              { path: '/faqs/', label: t.nav.faqs },
            ].map((item) => (
              <AppLink
                key={item.path}
                to={item.path}
                className="inline-flex items-center gap-1.5 text-[#F9F7F2]/90 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F5820D]" aria-hidden="true" />
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: BEFORE & AFTER PROJECT SHOWCASE */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <ProjectShowcaseSection compact maxItems={3} />
      </div>

      {/* SECTION 7: CUSTOMER REVIEWS */}
      <section className="bg-[#F3EFE6] border-y border-[#0F1B2D]/10 py-12 lg:py-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center space-y-5">
          <div className="space-y-2">
            <h2 className="font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.15] text-[#0F1B2D]">
              {t.sections.reviewsTitle}
            </h2>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
              <Star className="w-3.5 h-3.5 text-[#F5820D] fill-[#F5820D]" aria-hidden="true" />
              <span>{t.home.googleRatingBadge}</span>
            </p>
          </div>

          {currentReview ? (
            <div className="space-y-4">
              <div
                className="flex items-center justify-center gap-1"
                aria-label={`${currentReview.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < currentReview.rating
                        ? 'text-[#F5820D] fill-[#F5820D]'
                        : 'text-[#0F1B2D]/20'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-[#0F1B2D] max-w-2xl mx-auto">
                &ldquo;{currentReview.content}&rdquo;
              </blockquote>
              <div className="text-sm text-[#0F1B2D]/75 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                <span className="font-semibold text-[#0F1B2D]">{currentReview.customerName}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {currentReview.neighborhood && currentReview.neighborhood !== currentReview.city
                    ? `${currentReview.neighborhood}, ${currentReview.city}`
                    : currentReview.city}
                </span>
                {currentReview.serviceCategory && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{currentReview.serviceCategory}</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                {featuredReviews.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous review"
                      onClick={() =>
                        setActiveReviewIndex(
                          (i) => (i - 1 + featuredReviews.length) % featuredReviews.length,
                        )
                      }
                      className="w-9 h-9 rounded-full border border-[#0F1B2D]/20 bg-white flex items-center justify-center hover:bg-[#EAE3D5]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono tabular-nums text-[#0F1B2D]/70">
                      {(activeReviewIndex % featuredReviews.length) + 1} / {featuredReviews.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next review"
                      onClick={() =>
                        setActiveReviewIndex((i) => (i + 1) % featuredReviews.length)
                      }
                      className="w-9 h-9 rounded-full border border-[#0F1B2D]/20 bg-white flex items-center justify-center hover:bg-[#EAE3D5]"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <AppLink
                  to="/reviews/"
                  className="text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
                >
                  {language === 'am'
                    ? `ሁሉንም ${reviews.length} ግምገማዎች ያንብቡ →`
                    : `Read all ${reviews.length} reviews →`}
                </AppLink>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-[#0F1B2D]/10 px-6 py-7 sm:px-8 space-y-3">
              <Sparkles className="w-5 h-5 text-[#B45309] mx-auto" aria-hidden="true" />
              <h3 className="font-serif text-xl sm:text-2xl text-[#0F1B2D]">
                {t.home.googleEmptyTitle}
              </h3>
              <p className="text-sm text-[#0F1B2D]/75 max-w-xl mx-auto">
                {t.home.googleEmptyBody}
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center gap-4">
                <AppLink
                  to="/reviews/"
                  className="text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
                >
                  {t.home.visitReviewsPage}
                </AppLink>
                {business.googleBusinessProfileUrl && (
                  <a
                    href={business.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#B45309] hover:underline underline-offset-4"
                  >
                    {t.home.viewGoogleProfile}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="px-4 sm:px-6 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto rounded-3xl bg-[#EFEAE0] border border-[#0F1B2D]/10 px-6 sm:px-12 py-10 sm:py-12 text-center space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.home.readyEyebrow}
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.1] text-[#0F1B2D] max-w-2xl mx-auto text-balance">
            {t.sections.finalCtaHeadline}
          </h2>
          <p className="text-sm sm:text-base text-[#0F1B2D]/75 max-w-xl mx-auto">
            {t.sections.finalCtaSupport}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <AppLink
              to="/book/"
              prefill={{ serviceType: 'assessment' }}
              className="px-7 py-3.5 rounded-full bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {t.sections.finalCtaButton}
            </AppLink>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#0F1B2D]/15 text-[#0B1F3A] hover:bg-[#F9F7F2] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                <span>{t.home.chatWhatsapp}</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
