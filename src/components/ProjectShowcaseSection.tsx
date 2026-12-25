import { Camera, CheckCircle2, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { BeforeAfterSlider } from './BeforeAfterSlider.tsx';
import { AppLink } from './AppLink.tsx';

export function ProjectShowcaseSection({
  compact = false,
  maxItems,
}: {
  compact?: boolean;
  maxItems?: number;
}) {
  const { language, siteData, isAdmin } = useApp();
  const allProjects = siteData.projectShowcases || [];
  const projects = typeof maxItems === 'number' ? allProjects.slice(0, maxItems) : allProjects;
  const hasMore = allProjects.length > projects.length;

  const copy =
    language === 'am'
      ? {
          eyebrow: 'የአዲስ አበባ ስራዎች ማሳያ',
          title: 'በፊት እና በኋላ የተሰሩ የቤት ጥገና ውጤቶች።',
          subtitle:
            'እውነተኛ የአዲስ አበባ የጥገና ስራዎች ፎቶዎች በአስተዳዳሪ ሲጸድቁ እዚህ በንጽጽር ይታያሉ።',
          before: 'በፊት',
          after: 'በኋላ',
          dragHint: 'ንጽጽሩን ለማየት መስመሩን ወደ ግራ ወይም ቀኝ ይጎትቱ',
          emptyBadge: 'እውነተኛ የፎቶ መዝገብ',
          emptyHeadline: 'እያንዳንዱ የቦልድፊክስ ጉብኝት በፊት እና በኋላ ፎቶዎች ይመዘገባል።',
          emptyBody:
            'ቦልድፊክስ የውሸት ፎቶዎችን ወይም ያልተሰሩ ውጤቶችን አያሳይም። ከቦሌ፣ ላምበረት፣ ኮተቤ እና ሲኤምሲ የተነሱ እውነተኛ የበፊት እና የኋላ ፎቶዎች በአስተዳዳሪ ኮንሶል ሲጫኑ እዚህ ይታያሉ።',
          emptyAdminBtn: 'በአስተዳዳሪ ኮንሶል ፎቶ ይጫኑ →',
          emptyBookBtn: 'በፎቶ የተደገፈ የጥገና ጉብኝት ይዘዙ',
          sampleBullets: [
            'በደንበኛ ፖርታል ውስጥ የስራ በፊት እና በኋላ ፎቶ ማስረጃ',
            'በውጭ ለሚኖሩ ባለቤቶች ግልጽ የዋትስአፕ እና የፖርታል ሪፖርት',
            'የጥገና ጥራት እና የንጽህና ማረጋገጫ ፍተሻ',
          ],
          viewAllBtn: (count: number) => `ሁሉንም ${count} የበፊት እና በኋላ ስራዎች ይመልከቱ`,
        }
      : {
          eyebrow: 'Addis Ababa Project Showcase',
          title: 'Before & after residential care across Addis Ababa.',
          subtitle:
            'Real before-and-after job comparisons uploaded directly from verified Addis Ababa residential visits.',
          before: 'Before',
          after: 'After',
          dragHint: 'Drag slider or use arrow keys to compare',
          emptyBadge: 'Authentic Photo Documentation',
          emptyHeadline: 'Every Boldfix visit is documented with verified before & after photos.',
          emptyBody:
            'We never display stock makeovers as real repairs. Authentic before-and-after photo pairs from Bole, Lamberet, Kotebe, CMC, and surrounding neighborhoods appear interactively here as our team publishes completed job logs.',
          emptyAdminBtn: 'Upload Real Before & After Photos in Admin →',
          emptyBookBtn: 'Book a Documented Home Visit',
          sampleBullets: [
            'Clear before-and-after job documentation in your Customer Portal',
            'Transparent WhatsApp & portal updates for busy or diaspora owners',
            'Clean workmanship check before technician sign-off',
          ],
          viewAllBtn: (count: number) => `View all ${count} before & after projects`,
        };

  return (
    <section className={compact ? 'space-y-8' : 'max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-10'}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(1.9rem,3.3vw,2.9rem)] leading-[1.12] text-[#0F1B2D]">
            {copy.title}
          </h2>
          <p className="text-sm sm:text-base text-[#0F1B2D]/75">{copy.subtitle}</p>
        </div>
        {projects.length > 0 && (
          <p className="text-xs text-[#0F1B2D]/60 font-medium">{copy.dragHint}</p>
        )}
      </div>

      {projects.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, idx) => {
              const title = language === 'am' && proj.titleAm ? proj.titleAm : proj.titleEn;
              const summary = language === 'am' && proj.summaryAm ? proj.summaryAm : proj.summaryEn;
              const isFeaturedWide = projects.length % 2 === 1 && idx === 0;
              return (
                <article
                  key={proj.id}
                  className={
                    isFeaturedWide
                      ? 'md:col-span-2 rounded-3xl bg-white border border-[#0F1B2D]/12 overflow-hidden p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center'
                      : 'rounded-3xl bg-white border border-[#0F1B2D]/12 overflow-hidden p-5 space-y-4'
                  }
                >
                  <div className={isFeaturedWide ? 'lg:col-span-7' : ''}>
                    <BeforeAfterSlider
                      beforeUrl={proj.beforeImageUrl}
                      afterUrl={proj.afterImageUrl}
                      title={title}
                      beforeLabel={copy.before}
                      afterLabel={copy.after}
                    />
                  </div>
                  <div className={isFeaturedWide ? 'lg:col-span-5 space-y-3 px-1' : 'space-y-2 px-1'}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#0F1B2D]/65">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#B45309]">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {proj.neighborhood}, {proj.city}
                        </span>
                      </span>
                      <span>
                        {proj.serviceCategory}
                        {proj.completionDate ? ` · ${proj.completionDate}` : ''}
                      </span>
                    </div>
                    <h3
                      className={
                        isFeaturedWide
                          ? 'font-serif text-2xl sm:text-3xl text-[#0F1B2D]'
                          : 'font-serif text-2xl text-[#0F1B2D]'
                      }
                    >
                      {title}
                    </h3>
                    <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{summary}</p>
                  </div>
                </article>
              );
            })}
          </div>
          {hasMore && (
            <div>
              <AppLink
                to="/reviews/"
                className="inline-block px-6 py-3 rounded-full border border-[#0B1F3A]/25 bg-white text-sm font-semibold text-[#0B1F3A] hover:bg-[#F1EDE4] transition-colors whitespace-nowrap"
              >
                {copy.viewAllBtn(allProjects.length)} →
              </AppLink>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-7 sm:p-10">
          <div className="max-w-3xl space-y-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.emptyBadge}</span>
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0F1B2D]">{copy.emptyHeadline}</h3>
            <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{copy.emptyBody}</p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#0F1B2D]/80">
              {copy.sampleBullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <AppLink
                to="/book/"
                prefill={{ serviceType: 'assessment' }}
                className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B] transition-colors"
              >
                {copy.emptyBookBtn}
              </AppLink>
              {isAdmin && (
                <AppLink
                  to="/admin/"
                  preserveLang={false}
                  className="px-5 py-2.5 rounded-full border border-[#0B1F3A]/25 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F9F7F2]"
                >
                  {copy.emptyAdminBtn}
                </AppLink>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
