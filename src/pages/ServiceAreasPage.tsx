import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { checkServiceAvailability } from '../utils/boldfixLogic.ts';

export function ServiceAreasPage() {
  const { navigate, siteData, language, t } = useApp();
  const { serviceAreas } = siteData;

  const [city, setCity] = useState(serviceAreas[0]?.city || 'Addis Ababa');
  const [neighborhood, setNeighborhood] = useState(
    serviceAreas[0]?.neighborhoods[0]?.name || 'Bole',
  );
  const result = checkServiceAvailability(serviceAreas, city, neighborhood, language);

  const activeCities = serviceAreas.filter((c) => c.status === 'active');
  const plannedCities = serviceAreas.filter((c) => c.status === 'planned');

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-14">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">
          {t.serviceAreasPage.eyebrow}
        </p>
        <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
          {t.serviceAreasPage.title}
        </h1>
        <p className="text-base sm:text-lg text-[#0F1B2D]/75 leading-relaxed">
          {t.serviceAreasPage.sub}
        </p>
      </div>

      {/* Interactive Checker */}
      <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-2xl text-[#0F1B2D] flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
          <span>{t.serviceAreasPage.checkTitle}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="area-city" className="block text-xs font-semibold mb-1.5">
              {t.serviceAreasPage.cityLabel}
            </label>
            <select
              id="area-city"
              value={city}
              onChange={(e) => {
                const next = e.target.value;
                setCity(next);
                const found = serviceAreas.find((c) => c.city === next);
                setNeighborhood(found?.neighborhoods[0]?.name || '');
              }}
              className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            >
              {serviceAreas.map((c) => (
                <option key={c.city} value={c.city}>
                  {c.city} (
                  {c.status === 'active'
                    ? t.serviceAreasPage.activeStatus
                    : t.serviceAreasPage.plannedStatus}
                  )
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="area-neigh" className="block text-xs font-semibold mb-1.5">
              {t.serviceAreasPage.neighborhoodLabel}
            </label>
            <input
              id="area-neigh"
              type="text"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder={t.serviceAreasPage.neighborhoodPlaceholder}
              className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
          </div>
        </div>
        <div className="rounded-xl bg-[#F3EFE6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#0B1F3A]">{result.headline}</p>
            <p className="text-xs text-[#0F1B2D]/75 mt-0.5">{result.detail}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate('/book', {
                city: result.city,
                neighborhood: result.neighborhood,
                serviceType: result.available ? 'assessment' : 'individual',
              })
            }
            className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold shrink-0"
          >
            {result.available
              ? t.serviceAreasPage.bookNeighborhood
              : t.serviceAreasPage.registerInterest}
          </button>
        </div>
      </div>

      {/* Active Addis Ababa Areas */}
      {activeCities.map((c) => (
        <section key={c.city} className="space-y-5">
          <div className="border-b border-[#0F1B2D]/10 pb-3">
            <h2 className="font-serif text-3xl text-[#0F1B2D]">{c.city}</h2>
            <p className="text-sm text-[#0F1B2D]/65">{c.region}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {c.neighborhoods.map((n) => (
              <div
                key={n.name}
                className="rounded-2xl bg-white border border-[#0F1B2D]/10 p-5 flex items-center justify-between gap-3"
              >
                <div>
                  <h3 className="font-semibold text-[#0F1B2D]">{n.name}</h3>
                  <p className="text-xs text-[#0F1B2D]/65">
                    {n.subCity} {t.serviceAreasPage.subCitySuffix}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/book', {
                      city: c.city,
                      neighborhood: n.name,
                      serviceType: 'assessment',
                    })
                  }
                  className="text-xs font-semibold text-[#0B1F3A] hover:underline whitespace-nowrap"
                >
                  {n.status === 'active'
                    ? t.serviceAreasPage.activeBook
                    : t.serviceAreasPage.scheduledBook}
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Planned Ethiopian Cities */}
      {plannedCities.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">
            {t.serviceAreasPage.plannedCitiesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plannedCities.map((c) => (
              <div
                key={c.city}
                className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 p-5 space-y-1.5"
              >
                <p className="font-semibold text-[#0F1B2D]">{c.city}</p>
                <p className="text-xs text-[#0F1B2D]/65">{c.region}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
