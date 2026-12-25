import { Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { TRUSTED_CLIENTS } from '../data/trustedClients.ts';
import { resolveAssetUrl } from '../utils/wpRuntime.ts';

export function TrustedClientsSection({ compact = false }: { compact?: boolean }) {
  const { t } = useApp();

  return (
    <section
      aria-labelledby="trusted-clients-heading"
      className={
        compact
          ? 'space-y-8'
          : 'border-b border-[#0F1B2D]/10 bg-[#F9F7F2] py-14 lg:py-16'
      }
    >
      <div className={compact ? 'space-y-8' : 'max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#B45309]">
              {t.trustedClients.eyebrow}
            </p>
            <h2
              id="trusted-clients-heading"
              className="font-serif text-2xl sm:text-3xl text-[#0F1B2D]"
            >
              {t.trustedClients.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#0F1B2D]/70 max-w-md">
            {t.trustedClients.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {TRUSTED_CLIENTS.map((client) => (
            <div
              key={client.id}
              className="rounded-2xl bg-white border border-[#0F1B2D]/10 px-5 py-5 flex flex-col items-center justify-center gap-2.5 min-h-[112px] shadow-[0_1px_2px_rgba(15,27,45,0.03)] hover:border-[#0B1F3A]/25 transition-colors"
            >
              <picture className="flex items-center justify-center">
                {client.webpPath && (
                  <source type="image/webp" srcSet={resolveAssetUrl(client.webpPath)} />
                )}
                <img
                  src={resolveAssetUrl(client.logoPath)}
                  alt={client.name}
                  title={client.name}
                  width={client.width}
                  height={client.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-auto max-w-full object-contain ${client.imgClassName || 'max-h-12'} ${
                    client.invert ? 'invert' : ''
                  }`}
                />
              </picture>
              {client.showCaptionBelow ? (
                <span className="text-[11px] font-semibold text-[#0F1B2D]/85 text-center leading-tight">
                  {client.shortLabel}
                </span>
              ) : (
                <span className="sr-only">{client.name}</span>
              )}
            </div>
          ))}

          <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 px-5 py-5 flex flex-col items-center justify-center text-center gap-2 min-h-[112px]">
            <Building2 className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-semibold text-[#0F1B2D] leading-snug">
              {t.trustedClients.andManyMoreTitle}
            </p>
            <p className="text-[11px] text-[#0F1B2D]/65 leading-snug">
              {t.trustedClients.andManyMoreSub}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
