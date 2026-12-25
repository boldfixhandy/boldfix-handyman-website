import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { ProjectShowcaseSection } from '../components/ProjectShowcaseSection.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { AppLink } from '../components/AppLink.tsx';

export function ReviewsPage() {
  const { siteData, isAdmin, language, t } = useApp();
  const { reviews, business } = siteData;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {t.reviewsPage.eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
            {t.reviewsPage.title}
          </h1>
          <p className="text-base text-[#0F1B2D]/75 leading-relaxed">{t.reviewsPage.sub}</p>
        </div>

        {business.googleBusinessProfileUrl && (
          <a
            href={business.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#0F1B2D]/15 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F1EDE4] shrink-0"
          >
            <span>{t.reviewsPage.viewGoogleProfile}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Verified Google Business Profile Highlight Banner */}
      <div className="rounded-2xl bg-[#0B1F3A] text-[#F9F7F2] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#F5820D]">
            <Star className="w-5 h-5 fill-current" aria-hidden="true" />
            <span className="font-serif text-xl sm:text-2xl text-white">
              {t.reviewsPage.googleRatingHeadline}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#F9F7F2]/80">
            {t.reviewsPage.googleRatingDetail}
          </p>
        </div>
        {business.googleBusinessProfileUrl && (
          <a
            href={business.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-xs font-semibold shrink-0"
          >
            <span>{t.reviewsPage.viewGoogleProfile}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                {rev.photoUrl && (
                  <SafeImage
                    src={rev.photoUrl}
                    alt={`${rev.serviceCategory} - ${rev.neighborhood}`}
                    className="rounded-xl aspect-[16/10] w-full mb-2"
                  />
                )}
                <div
                  className="flex items-center gap-1"
                  aria-label={`${rev.rating} / 5`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < rev.rating ? 'text-[#B45309] fill-current' : 'text-[#0F1B2D]/20'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                {rev.content.trim() ? (
                  <p className="text-sm sm:text-base text-[#0F1B2D]/85 leading-relaxed">
                    &ldquo;{rev.content}&rdquo;
                  </p>
                ) : (
                  <p className="text-sm italic text-[#0F1B2D]/60 leading-relaxed">
                    {language === 'am'
                      ? `በGoogle ላይ ${rev.rating}/5 ኮከብ ደረጃ ተሰጥቷል።`
                      : `Rated ${rev.rating} out of 5 stars on Google.`}
                  </p>
                )}
              </div>
              <div className="pt-4 border-t border-[#0F1B2D]/10 text-xs text-[#0F1B2D]/70 space-y-1">
                <p className="font-semibold text-[#0F1B2D]">{rev.customerName}</p>
                <p>
                  {rev.neighborhood && rev.neighborhood !== rev.city
                    ? `${rev.neighborhood}, ${rev.city}`
                    : rev.city}{' '}
                  · {rev.serviceCategory}
                </p>
                {rev.isVerified && (
                  <p className="inline-flex items-center gap-1 text-[#0B1F3A] font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.reviewsPage.verifiedCustomer}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-10 sm:p-14 text-center space-y-5">
          <ShieldCheck className="w-8 h-8 text-[#0B1F3A] mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-[#0F1B2D]">{t.reviewsPage.emptyTitle}</h2>
          <p className="text-sm sm:text-base text-[#0F1B2D]/75 max-w-xl mx-auto">
            {t.reviewsPage.emptyBody}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <AppLink
              to="/book/"
              prefill={{ serviceType: 'assessment' }}
              className="px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold"
            >
              {t.reviewsPage.bookBtn}
            </AppLink>
            {isAdmin && (
              <AppLink
                to="/admin/"
                preserveLang={false}
                className="px-6 py-3 rounded-full border border-[#0B1F3A]/25 text-sm font-semibold text-[#0B1F3A]"
              >
                {t.reviewsPage.adminBtn}
              </AppLink>
            )}
          </div>
        </div>
      )}

      {/* Before & After Addis Ababa Project Showcase */}
      <div className="pt-4 border-t border-[#0F1B2D]/10">
        <ProjectShowcaseSection compact />
      </div>
    </div>
  );
}
