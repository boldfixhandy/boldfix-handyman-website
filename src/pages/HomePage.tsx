import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Headphones,
  MapPin,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { MEMBERSHIP_PLANS_AM } from '../data/defaultSiteConfig.ts';
import { MARQUEE_TASKS, SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { MARQUEE_TASKS_AM, SERVICE_CATEGORIES_AM } from '../data/servicesCatalogAm.ts';
import {
  buildWhatsAppUrl,
  checkServiceAvailability,
  formatEtb,
} from '../utils/boldfixLogic.ts';
import { ProjectShowcaseSection } from '../components/ProjectShowcaseSection.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { TrustedClientsSection } from '../components/TrustedClientsSection.tsx';

export function HomePage() {
  const { navigate, language, t, siteData } = useApp();
  const { business, serviceAreas, membershipPlans, professionals, reviews } = siteData;

  const [selectedCity, setSelectedCity] = useState(serviceAreas[0]?.city || 'Addis Ababa');
  const activeCityObj = useMemo(
    () => serviceAreas.find((c) => c.city === selectedCity) || serviceAreas[0],
    [serviceAreas, selectedCity],
  );
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(
    activeCityObj?.neighborhoods[0]?.name || 'Bole',
  );
  const [availabilityChecked, setAvailabilityChecked] = useState<ReturnType<
    typeof checkServiceAvailability
  > | null>(null);

  const [activeProIndex, setActiveProIndex] = useState(0);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const servicesScrollRef = useRef<HTMLDivElement>(null);

  const handleCityChange = (nextCity: string) => {
    setSelectedCity(nextCity);
    const found = serviceAreas.find((c) => c.city === nextCity);
    setSelectedNeighborhood(found?.neighborhoods[0]?.name || '');
    setAvailabilityChecked(null);
  };

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    setAvailabilityChecked(
      checkServiceAvailability(serviceAreas, selectedCity, selectedNeighborhood, language),
    );
  };

  const scrollServices = (dir: 'prev' | 'next') => {
    if (!servicesScrollRef.current) return;
    const offset = dir === 'next' ? 380 : -380;
    servicesScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsAppUrl(business.whatsappNumber, {
    templatePrefix: business.whatsappDefaultMessage,
  });

  const trustIcons = [UserCheck, ClipboardCheck, SlidersHorizontal, Headphones, ShieldCheck];
  const marqueeList = language === 'am' ? MARQUEE_TASKS_AM : MARQUEE_TASKS;

  // Honest fallback display slots when admin hasn't published individual staff bios yet
  const teamShowcase =
    professionals.length > 0
      ? professionals.map((p) => ({
          key: String(p.id),
          name: p.name,
          subtitle: `${p.specialization}${p.experienceLabel ? ` · ${p.experienceLabel}` : ''}`,
          bio: p.bio,
          skills: p.skillsJson,
          photoUrl:
            p.photoUrl || '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
          status: p.status,
          isVerifiedRoster: true,
        }))
      : t.home.fallbackPros.map((fp) => ({
          ...fp,
          isVerifiedRoster: false,
        }));

  const currentPro = teamShowcase[activeProIndex] || teamShowcase[0];
  const currentReview = reviews[activeReviewIndex] || null;

  return (
    <div className="space-y-0">
      {/* SECTION 2: HERO */}
      <section className="px-3 sm:px-6 pt-2 pb-10">
        <div className="max-w-[1320px] mx-auto relative rounded-3xl overflow-hidden bg-[#F9F7F2] border border-[#0F1B2D]/10 min-h-[560px] lg:min-h-[640px] flex items-center">
          <div className="absolute inset-0 md:left-[44%]">
            <SafeImage
              src="/src/assets/images/boldfix_hero_enhanced_1797455522375.jpg"
              alt="Boldfix technician in branded uniform installing and testing a kitchen range hood in a sunlit Addis Ababa home"
              className="w-full h-full object-center"
              priority
            />
            <div
              className="absolute inset-0 bg-[#F9F7F2]/88 md:bg-transparent md:bg-gradient-to-r md:from-[#F9F7F2] md:via-[#F9F7F2]/18 md:to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#F9F7F2]/85 via-transparent to-transparent lg:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 py-12 lg:py-16">
            <div className="max-w-[590px] space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#B45309]">
                {t.hero.tagline}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.9rem)] leading-[1.06] tracking-tight text-[#0F1B2D] font-medium">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#0F1B2D]/80 leading-relaxed">
                {t.hero.supporting}
              </p>

              {/* Service-Area Checker */}
              <form
                onSubmit={handleCheckAvailability}
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 border border-[#0F1B2D]/12 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="hero-neighborhood"
                    className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-1.5"
                  >
                    <MapPin className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                    <span>{t.hero.areaLabel}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate('/service-areas')}
                    className="text-xs font-medium text-[#0B1F3A]/75 hover:text-[#0B1F3A] underline underline-offset-2"
                  >
                    {t.hero.coverageMap}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-4">
                    <label htmlFor="hero-city" className="sr-only">
                      {t.hero.cityLabel}
                    </label>
                    <select
                      id="hero-city"
                      value={selectedCity}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm text-[#0F1B2D] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                    >
                      {serviceAreas.map((area) => (
                        <option key={area.city} value={area.city}>
                          {area.city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="hero-neighborhood" className="sr-only">
                      {t.hero.neighborhoodLabel}
                    </label>
                    {activeCityObj && activeCityObj.neighborhoods.length > 0 ? (
                      <select
                        id="hero-neighborhood"
                        value={selectedNeighborhood}
                        onChange={(e) => {
                          setSelectedNeighborhood(e.target.value);
                          setAvailabilityChecked(null);
                        }}
                        className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm text-[#0F1B2D] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                      >
                        {activeCityObj.neighborhoods.map((n) => (
                          <option key={n.name} value={n.name}>
                            {n.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id="hero-neighborhood"
                        type="text"
                        value={selectedNeighborhood}
                        onChange={(e) => setSelectedNeighborhood(e.target.value)}
                        placeholder={t.hero.areaPlaceholder}
                        className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm text-[#0F1B2D] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                      />
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <button
                      type="submit"
                      className="w-full h-11 px-4 rounded-xl bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      {t.hero.checkAvailability}
                    </button>
                  </div>
                </div>

                {availabilityChecked && (
                  <div
                    role="status"
                    className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      availabilityChecked.available
                        ? 'bg-[#0B1F3A]/8 text-[#0B1F3A]'
                        : 'bg-[#B45309]/12 text-[#7C3A05]'
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{availabilityChecked.headline}</p>
                      <p className="text-xs opacity-85 mt-0.5">{availabilityChecked.detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/book', {
                          city: availabilityChecked.city,
                          neighborhood: availabilityChecked.neighborhood,
                          serviceType: availabilityChecked.available ? 'assessment' : 'individual',
                        })
                      }
                      className="shrink-0 px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B] whitespace-nowrap"
                    >
                      {availabilityChecked.available ? t.hero.requestVisit : t.hero.joinWaitlist}
                    </button>
                  </div>
                )}
              </form>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/book', {
                      city: selectedCity,
                      neighborhood: selectedNeighborhood,
                      serviceType: 'assessment',
                    })
                  }
                  className="px-6 py-3.5 rounded-full bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {t.hero.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="px-6 py-3.5 rounded-full bg-white/90 text-[#0B1F3A] hover:bg-white border border-[#0B1F3A]/20 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {t.hero.secondaryCta}
                </button>
              </div>

              {/* Honest Trust Line */}
              <p className="text-xs text-[#0F1B2D]/70 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  {reviews.length > 0
                    ? t.hero.publishedReviewsLabel(reviews.length)
                    : t.hero.trustNote}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.quotesBillingEtb}</span>
              </p>
            </div>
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
      <TrustedClientsSection />

      {/* SECTION 4: THE BOLDFIX DIFFERENCE */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 lg:py-24 space-y-20">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.home.differenceEyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] text-[#0F1B2D]">
            {t.sections.differenceHeadline}
          </h2>
        </div>

        {/* 4A. ONE TRUSTED PARTNER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#0B1F3A]/70">
              {t.home.pillars.p1Tag}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl leading-[1.14] text-[#0F1B2D]">
              {t.home.pillars.p1Title}
            </h3>
            <p className="text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.home.pillars.p1Body1}
            </p>
            <p className="text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.home.pillars.p1Body2}
            </p>
          </div>
          <div className="lg:col-span-7">
            <SafeImage
              src="/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg"
              alt="Two Boldfix craftsmen sanding and refinishing solid wood kitchen cabinet doors"
              className="rounded-3xl aspect-[4/3] w-full shadow-sm border border-[#0F1B2D]/10"
            />
          </div>
        </div>

        {/* 4B. ONE ORGANIZED EXPERIENCE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 relative">
            <SafeImage
              src="/src/assets/images/boldfix_kitchen_hood_enhanced_1797455523829.jpg"
              alt="Boldfix technician in branded uniform installing and calibrating a kitchen range hood"
              className="rounded-3xl aspect-[4/3] w-full shadow-sm border border-[#0F1B2D]/10"
            />
            <div className="hidden sm:flex flex-col gap-2.5 absolute bottom-5 left-5 right-5 sm:right-auto sm:w-[310px]">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-[#0F1B2D]/10 shadow-md flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-[#0B1F3A]/70">
                    {t.home.pillars.p2OverlayTop}
                  </p>
                  <p className="text-xs font-semibold text-[#0F1B2D]">
                    {t.home.pillars.p2OverlayItem}
                  </p>
                </div>
                <Check className="w-4 h-4 text-[#0B1F3A] shrink-0" aria-hidden="true" />
              </div>
              <div className="bg-[#0B1F3A]/95 backdrop-blur-sm text-[#F9F7F2] rounded-xl p-3 shadow-md">
                <p className="text-[11px] text-[#F5820D] font-medium">
                  {t.home.pillars.p2OverlayTag}
                </p>
                <p className="text-xs font-semibold mt-0.5">{t.home.pillars.p2OverlaySub}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#0B1F3A]/70">
              {t.home.pillars.p2Tag}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl leading-[1.14] text-[#0F1B2D]">
              {t.home.pillars.p2Title}
            </h3>
            <p className="text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.home.pillars.p2Body1}
            </p>
            <p className="text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.home.pillars.p2Body2}
            </p>
          </div>
        </div>

        {/* 4C. ONE LONG-TERM RELATIONSHIP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#0B1F3A]/70">
              {t.home.pillars.p3Tag}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl leading-[1.14] text-[#0F1B2D]">
              {t.home.pillars.p3Title}
            </h3>
            <p className="text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.home.pillars.p3Body}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/how-it-works')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
              >
                <span>{t.home.pillars.p3Link}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SafeImage
              src="/src/assets/images/boldfix_smartlock_enhanced_1797455524167.jpg"
              alt="Cleanly installed matte-black digital keypad smart lock on a finished timber residential door"
              className="rounded-3xl aspect-[4/3] w-full shadow-sm border border-[#0F1B2D]/10"
            />
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW IT WORKS */}
      <section className="bg-[#0B1F3A] text-[#F9F7F2] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#F5820D]">{t.home.howEyebrow}</p>
            <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12]">
              {t.sections.howItWorksTitle}
            </h2>
            <p className="text-base text-[#F9F7F2]/80">{t.home.howSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.home.howSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl bg-white/6 border border-white/12 p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="font-mono text-sm text-[#F5820D] tabular-nums">{step.num}</span>
                  <h3 className="font-serif text-2xl leading-snug text-white">{step.title}</h3>
                  <p className="text-sm text-[#F9F7F2]/80 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/book', { serviceType: 'assessment' })}
              className="px-6 py-3.5 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-sm font-semibold transition-colors"
            >
              {t.hero.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => navigate('/how-it-works')}
              className="px-6 py-3.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
            >
              {t.home.howSecondaryCta}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: SERVICES CATALOGUE & MARQUEE */}
      <section className="py-20 lg:py-24 space-y-10 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#B45309]">
              {t.home.servicesEyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] text-[#0F1B2D]">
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
            const amCat = language === 'am' ? SERVICE_CATEGORIES_AM[service.slug] : undefined;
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
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="text-xs font-semibold text-[#0B1F3A] hover:underline whitespace-nowrap"
                  >
                    {t.home.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/book', {
                        serviceSlug: service.slug,
                        serviceType: 'individual',
                      })
                    }
                    className="px-3.5 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B] transition-colors whitespace-nowrap"
                  >
                    {t.home.requestService}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0B1F3A]/25 bg-white text-sm font-semibold text-[#0B1F3A] hover:bg-[#F1EDE4] transition-colors"
          >
            <span>{t.home.browseAll14}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* BEFORE & AFTER ADDIS ABABA PROJECT SHOWCASE */}
      <ProjectShowcaseSection />

      {/* SECTION 7: PROFESSIONAL TEAM */}
      <section className="bg-[#F3EFE6] border-y border-[#0F1B2D]/10 py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wide text-[#B45309]">
              {t.home.professionalsEyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-[#0F1B2D]">
              {t.sections.professionalsTitle}
            </h2>
            <p className="text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.home.professionalsSub}
            </p>

            {/* Interactive Tabs */}
            <div role="tablist" aria-label="Professionals showcase" className="flex flex-wrap gap-2">
              {teamShowcase.map((pro, idx) => (
                <button
                  key={pro.key}
                  role="tab"
                  type="button"
                  aria-selected={activeProIndex === idx}
                  onClick={() => setActiveProIndex(idx)}
                  className={`px-4 py-2.5 rounded-xl text-left transition-colors border ${
                    activeProIndex === idx
                      ? 'bg-[#0B1F3A] text-[#F9F7F2] border-[#0B1F3A]'
                      : 'bg-white text-[#0F1B2D] border-[#0F1B2D]/12 hover:bg-[#EAE3D5]/60'
                  }`}
                >
                  <span className="block text-sm font-semibold">{pro.name}</span>
                  <span
                    className={`block text-xs ${
                      activeProIndex === idx ? 'text-[#F9F7F2]/75' : 'text-[#0F1B2D]/60'
                    }`}
                  >
                    {pro.subtitle}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/professionals')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
              >
                <span>{t.home.professionalsLink}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#0F1B2D]/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <SafeImage
                  src={currentPro.photoUrl}
                  alt={currentPro.name}
                  className="aspect-square sm:h-full w-full"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#B45309]">{currentPro.status}</p>
                  <h3 className="font-serif text-2xl text-[#0F1B2D]">{currentPro.name}</h3>
                  <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{currentPro.bio}</p>
                </div>
                <div className="pt-2 border-t border-[#0F1B2D]/10">
                  <p className="text-xs font-semibold text-[#0B1F3A] mb-1.5">
                    {t.home.coreCapabilities}
                  </p>
                  <p className="text-xs text-[#0F1B2D]/75 leading-relaxed">
                    {currentPro.skills.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: MEMBERSHIP & HOME CARE PLANS */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 lg:py-24 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.home.membershipEyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] text-[#0F1B2D]">
            {t.sections.membershipTitle}
          </h2>
          <p className="text-base text-[#0F1B2D]/75">{t.home.membershipSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {membershipPlans.map((plan, idx) => {
            const amPlan = language === 'am' ? MEMBERSHIP_PLANS_AM[plan.id] : undefined;
            const planName = amPlan ? amPlan.name : plan.name;
            const planAudience = amPlan ? amPlan.audience : plan.audience;
            const planSummary = amPlan ? amPlan.summary : plan.summary;
            const planLabor = amPlan ? amPlan.includedLabor : plan.includedLabor;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 flex flex-col justify-between space-y-6 border ${
                  idx === 1
                    ? 'bg-[#0B1F3A] text-[#F9F7F2] border-[#0B1F3A]'
                    : 'bg-white text-[#0F1B2D] border-[#0F1B2D]/12'
                }`}
              >
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p
                      className={`text-xs font-medium ${
                        idx === 1 ? 'text-[#F5820D]' : 'text-[#0B1F3A]/70'
                      }`}
                    >
                      {planAudience}
                    </p>
                    <h3 className="font-serif text-2xl font-medium">{planName}</h3>
                  </div>

                  <div className="py-3 border-y border-current/12">
                    <p className="font-mono text-xl font-semibold tabular-nums">
                      {formatEtb(plan.priceEtb, language)}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        idx === 1 ? 'text-[#F9F7F2]/75' : 'text-[#0F1B2D]/65'
                      }`}
                    >
                      {plan.visitsPerYear
                        ? t.home.visitsPerYear(plan.visitsPerYear, plan.visitDurationHours || 2)
                        : t.home.customCadence}
                    </p>
                  </div>

                  <p
                    className={`text-sm leading-relaxed ${
                      idx === 1 ? 'text-[#F9F7F2]/85' : 'text-[#0F1B2D]/75'
                    }`}
                  >
                    {planSummary}
                  </p>

                  <ul className="space-y-2 text-sm">
                    {planLabor.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx === 1 ? 'text-[#F5820D]' : 'text-[#0B1F3A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={idx === 1 ? 'text-[#F9F7F2]/90' : 'text-[#0F1B2D]/80'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate('/book', {
                      serviceType: 'membership',
                      planName: plan.name,
                    })
                  }
                  className={`w-full py-3 rounded-full text-sm font-semibold transition-colors ${
                    idx === 1
                      ? 'bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5]'
                      : 'bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B]'
                  }`}
                >
                  {t.home.enquireAbout(planName)}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/pricing')}
            className="px-6 py-3 rounded-full border border-[#0B1F3A]/25 bg-white text-sm font-semibold text-[#0B1F3A] hover:bg-[#F1EDE4] transition-colors"
          >
            {t.home.comparePlansBtn}
          </button>
          <button
            type="button"
            onClick={() => navigate('/book', { serviceType: 'individual' })}
            className="px-6 py-3 rounded-full text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
          >
            {t.home.orSingleService}
          </button>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER STORIES & GOOGLE REVIEWS */}
      <section className="bg-[#F3EFE6] border-y border-[#0F1B2D]/10 py-20">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#B45309]">
              {t.sections.reviewsTitle}
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white border border-[#0F1B2D]/10 text-xs font-semibold text-[#0B1F3A]">
              <Star className="w-3.5 h-3.5 text-[#F5820D] fill-[#F5820D]" aria-hidden="true" />
              <span>{t.home.googleRatingBadge}</span>
            </div>
          </div>

          {currentReview ? (
            <div className="space-y-6 pt-2">
              <blockquote className="font-serif text-2xl sm:text-3xl leading-relaxed text-[#0F1B2D]">
                &ldquo;{currentReview.content}&rdquo;
              </blockquote>
              <div className="text-sm text-[#0F1B2D]/75">
                <span className="font-semibold text-[#0F1B2D]">{currentReview.customerName}</span>
                <span aria-hidden="true"> · </span>
                <span>
                  {currentReview.neighborhood}, {currentReview.city}
                </span>
                {currentReview.isVerified && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="text-[#0B1F3A] font-medium">{t.home.verifiedCustomer}</span>
                  </>
                )}
              </div>

              {reviews.length > 1 && (
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() =>
                      setActiveReviewIndex((i) => (i - 1 + reviews.length) % reviews.length)
                    }
                    className="w-10 h-10 rounded-full border border-[#0F1B2D]/20 bg-white flex items-center justify-center hover:bg-[#EAE3D5]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono tabular-nums text-[#0F1B2D]/70">
                    {activeReviewIndex + 1} / {reviews.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => setActiveReviewIndex((i) => (i + 1) % reviews.length)}
                    className="w-10 h-10 rounded-full border border-[#0F1B2D]/20 bg-white flex items-center justify-center hover:bg-[#EAE3D5]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-[#0F1B2D]/10 p-8 sm:p-10 space-y-4">
              <Sparkles className="w-6 h-6 text-[#B45309] mx-auto" aria-hidden="true" />
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0F1B2D]">
                {t.home.googleEmptyTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#0F1B2D]/75 max-w-xl mx-auto">
                {t.home.googleEmptyBody}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/reviews')}
                  className="text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
                >
                  {t.home.visitReviewsPage}
                </button>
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

      {/* SECTION 10: OLD WAY VS BOLDFIX WAY */}
      <section className="max-w-[1140px] mx-auto px-5 sm:px-8 py-20 lg:py-24 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] text-[#0F1B2D]">
            {t.sections.comparisonTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-8 space-y-5">
            <h3 className="font-serif text-2xl text-[#0F1B2D]/75">{t.home.traditionalTitle}</h3>
            <ul className="space-y-3.5 text-sm sm:text-base text-[#0F1B2D]/75">
              {t.home.traditionalItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <X className="w-4 h-4 text-[#0F1B2D]/45 shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#0B1F3A] text-[#F9F7F2] p-8 space-y-5">
            <h3 className="font-serif text-2xl text-white">{t.home.boldfixWayTitle}</h3>
            <ul className="space-y-3.5 text-sm sm:text-base text-[#F9F7F2]/90">
              {t.home.boldfixWayItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#F5820D] shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-[1280px] mx-auto rounded-3xl bg-[#EFEAE0] border border-[#0F1B2D]/10 px-6 sm:px-12 py-16 text-center space-y-6">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.home.readyEyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.1] text-[#0F1B2D] max-w-2xl mx-auto">
            {t.sections.finalCtaHeadline}
          </h2>
          <p className="text-base sm:text-lg text-[#0F1B2D]/75 max-w-xl mx-auto">
            {t.sections.finalCtaSupport}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/book', { serviceType: 'assessment' })}
              className="px-7 py-3.5 rounded-full bg-[#0B1F3A] text-[#F9F7F2] hover:bg-[#15325B] text-sm font-semibold transition-colors"
            >
              {t.sections.finalCtaButton}
            </button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#0F1B2D]/15 text-[#0B1F3A] hover:bg-[#F9F7F2] text-sm font-semibold transition-colors"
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
