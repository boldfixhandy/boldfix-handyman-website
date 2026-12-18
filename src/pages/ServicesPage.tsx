import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { SERVICE_CATEGORIES_AM } from '../data/servicesCatalogAm.ts';
import { SafeImage } from '../components/SafeImage.tsx';

export function ServicesPage() {
  const { navigate, language, t } = useApp();
  const [query, setQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'direct' | 'partner_coordinated'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter((cat) => {
      if (scopeFilter !== 'all' && cat.executionScope !== scopeFilter) return false;
      if (!q) return true;
      const am = SERVICE_CATEGORIES_AM[cat.slug];
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.amharicTitle.toLowerCase().includes(q) ||
        cat.shortDescription.toLowerCase().includes(q) ||
        (am?.shortDescription.toLowerCase().includes(q) ?? false) ||
        cat.examples.some((ex) => ex.toLowerCase().includes(q)) ||
        (am?.examples.some((ex) => ex.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [query, scopeFilter]);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">
          {t.servicesPage.eyebrow}
        </p>
        <h1 className="font-serif text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
          {t.servicesPage.title}
        </h1>
        <p className="text-base sm:text-lg text-[#0F1B2D]/75 leading-relaxed">
          {t.servicesPage.sub}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0F1B2D]/12">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE0] rounded-xl w-fit">
          {[
            { id: 'all', label: t.servicesPage.allTab },
            { id: 'direct', label: t.servicesPage.directTab },
            { id: 'partner_coordinated', label: t.servicesPage.partnerTab },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScopeFilter(tab.id as typeof scopeFilter)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                scopeFilter === tab.id
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'text-[#0F1B2D]/70 hover:text-[#0F1B2D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#0F1B2D]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.servicesPage.searchPlaceholder}
            aria-label={t.servicesPage.searchPlaceholder}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#0F1B2D]/15 text-sm text-[#0F1B2D] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#0F1B2D]/10 p-10 text-center space-y-3">
          <p className="font-serif text-2xl text-[#0F1B2D]">{t.servicesPage.emptyTitle}</p>
          <p className="text-sm text-[#0F1B2D]/70">{t.servicesPage.emptyBody}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setScopeFilter('all');
            }}
            className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
          >
            {t.servicesPage.resetBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => {
            const amCat = language === 'am' ? SERVICE_CATEGORIES_AM[service.slug] : undefined;
            const title = language === 'am' ? service.amharicTitle : service.title;
            const shortDesc = amCat ? amCat.shortDescription : service.shortDescription;
            const examples = amCat ? amCat.examples : service.examples;

            return (
              <article
                key={service.slug}
                className="rounded-2xl bg-white border border-[#0F1B2D]/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <SafeImage
                    src={service.imageUrl}
                    alt={title}
                    className="aspect-[4/3] w-full"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#0F1B2D]/65">
                      <span className="font-mono tabular-nums">
                        {String(service.id).padStart(2, '0')}
                      </span>
                      <span>
                        {service.executionScope === 'direct'
                          ? t.servicesPage.directLabel
                          : t.servicesPage.partnerLabel}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl text-[#0F1B2D]">{title}</h2>
                    <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{shortDesc}</p>
                    <ul className="space-y-1.5 pt-2 text-xs text-[#0F1B2D]/75 border-t border-[#0F1B2D]/8">
                      {examples.slice(0, 3).map((ex) => (
                        <li key={ex} className="flex items-start gap-2">
                          <span aria-hidden="true">·</span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:underline"
                  >
                    <span>{t.servicesPage.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/book', { serviceSlug: service.slug, serviceType: 'individual' })
                    }
                    className="px-4 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B] transition-colors whitespace-nowrap"
                  >
                    {t.servicesPage.requestService}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
