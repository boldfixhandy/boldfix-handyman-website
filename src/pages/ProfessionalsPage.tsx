import { CheckCircle2, ClipboardCheck, ShieldCheck, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SafeImage } from '../components/SafeImage.tsx';

export function ProfessionalsPage() {
  const { navigate, siteData, isAdmin, t } = useApp();
  const { professionals } = siteData;
  const pillarIcons = [UserCheck, ShieldCheck, ClipboardCheck, CheckCircle2];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">
          {t.professionalsPage.eyebrow}
        </p>
        <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
          {t.professionalsPage.title}
        </h1>
        <p className="text-base sm:text-lg text-[#0F1B2D]/75 leading-relaxed">
          {t.professionalsPage.sub}
        </p>
      </div>

      {/* Staff Profiles Grid (or Honest Verification Notice if none published yet) */}
      {professionals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {professionals.map((pro) => (
            <article
              key={pro.id}
              className="rounded-2xl bg-white border border-[#0F1B2D]/12 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <SafeImage
                  src={
                    pro.photoUrl ||
                    '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg'
                  }
                  alt={pro.name}
                  className="aspect-square w-full"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#0F1B2D]/65">
                    <span>{pro.specialization}</span>
                    <span>{pro.status}</span>
                  </div>
                  <h2 className="font-serif text-2xl text-[#0F1B2D]">{pro.name}</h2>
                  <p className="text-xs font-medium text-[#B45309]">
                    {pro.roleTitle}
                    {pro.experienceLabel ? ` · ${pro.experienceLabel}` : ''}
                  </p>
                  <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{pro.bio}</p>
                  {pro.skillsJson.length > 0 && (
                    <p className="text-xs text-[#0F1B2D]/65 pt-2 border-t border-[#0F1B2D]/10">
                      {pro.skillsJson.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white border border-[#0F1B2D]/12 p-7 sm:p-10">
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <SafeImage
              src="/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg"
              alt="Boldfix carpentry and cabinet refinishing craftsmen"
              className="rounded-2xl aspect-[4/3]"
            />
            <SafeImage
              src="/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg"
              alt="Boldfix electrical and solar backup diagnostic technician"
              className="rounded-2xl aspect-[4/3]"
            />
            <SafeImage
              src="/src/assets/images/tv_mounting_finished_1797490301860.jpg"
              alt="Boldfix technician aligning a level wall-mounted flat-screen TV"
              className="rounded-2xl aspect-[4/3]"
            />
            <SafeImage
              src="/src/assets/images/framed_art_4x3.jpg"
              alt="Boldfix technician hanging framed artwork while wearing protective shoe covers"
              className="rounded-2xl aspect-[4/3]"
            />
            <SafeImage
              src="/src/assets/images/office_painting_team_1797489565317.jpg"
              alt="Boldfix painters finishing an interior commercial office wall repaint"
              className="rounded-2xl aspect-[4/3]"
            />
            <SafeImage
              src="/src/assets/images/fluted_wall_finished_1797489593513.jpg"
              alt="Boldfix crew completing vertical fluted timber entrance wall paneling"
              className="rounded-2xl aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold text-[#B45309]">
              {t.professionalsPage.policyEyebrow}
            </p>
            <h2 className="font-serif text-3xl text-[#0F1B2D]">
              {t.professionalsPage.policyTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#0F1B2D]/75 leading-relaxed">
              {t.professionalsPage.policyBody}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/book', { serviceType: 'assessment' })}
                className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
              >
                {t.professionalsPage.bookBtn}
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="px-5 py-2.5 rounded-full border border-[#0B1F3A]/25 text-xs font-semibold text-[#0B1F3A]"
                >
                  {t.professionalsPage.adminBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Selection, Training, Supervision & Quality Control */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#B45309]">
            {t.professionalsPage.frameworkEyebrow}
          </p>
          <h2 className="font-serif text-3xl text-[#0F1B2D]">
            {t.professionalsPage.frameworkTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.professionalsPage.pillars.map((item, idx) => {
            const Icon = pillarIcons[idx] || ShieldCheck;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 p-7 space-y-3"
              >
                <Icon className="w-5 h-5 text-[#0B1F3A]" aria-hidden="true" />
                <h3 className="font-serif text-xl text-[#0F1B2D]">{item.title}</h3>
                <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
