import { useMemo, useState } from 'react';
import { Check, Sliders } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { MEMBERSHIP_PLANS_AM } from '../data/defaultSiteConfig.ts';
import {
  formatEtb,
  recommendMembershipPlan,
  type RecommendationInput,
} from '../utils/boldfixLogic.ts';

export function PricingPage() {
  const { navigate, siteData, language, t } = useApp();
  const { membershipPlans } = siteData;

  const [recInput, setRecInput] = useState<RecommendationInput>({
    propertySize: '2_3br',
    propertyType: 'apartment',
    requirementsCount: 4,
    visitFrequency: 'quarterly',
    budgetPreference: 'balanced',
  });

  const recommendation = useMemo(
    () => recommendMembershipPlan(recInput, membershipPlans, language),
    [recInput, membershipPlans, language],
  );

  const recommendedPlanCanonical = useMemo(
    () => membershipPlans.find((p) => p.id === recommendation.recommendedPlanId),
    [membershipPlans, recommendation.recommendedPlanId],
  );

  const recommendedDisplayName = useMemo(() => {
    if (language === 'am' && recommendation.recommendedPlanId) {
      return MEMBERSHIP_PLANS_AM[recommendation.recommendedPlanId]?.name || recommendation.recommendedPlanName;
    }
    return recommendation.recommendedPlanName;
  }, [language, recommendation]);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">
          {t.pricingPage.eyebrow}
        </p>
        <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0F1B2D]">
          {t.pricingPage.title}
        </h1>
        <p className="text-base sm:text-lg text-[#0F1B2D]/75 leading-relaxed">
          {t.pricingPage.sub}
        </p>
      </div>

      {/* Mode Comparison Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-7 space-y-3">
          <p className="text-xs font-semibold text-[#0B1F3A]/70">{t.pricingPage.opt1Tag}</p>
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.pricingPage.opt1Title}</h2>
          <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{t.pricingPage.opt1Body}</p>
          <button
            type="button"
            onClick={() => navigate('/book', { serviceType: 'individual' })}
            className="mt-2 px-5 py-2.5 rounded-full border border-[#0B1F3A]/25 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F1EDE4]"
          >
            {t.pricingPage.opt1Btn}
          </button>
        </div>

        <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/12 p-7 space-y-3">
          <p className="text-xs font-semibold text-[#B45309]">{t.pricingPage.opt2Tag}</p>
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.pricingPage.opt2Title}</h2>
          <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{t.pricingPage.opt2Body}</p>
          <button
            type="button"
            onClick={() => navigate('/book', { serviceType: 'assessment' })}
            className="mt-2 px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B]"
          >
            {t.pricingPage.opt2Btn}
          </button>
        </div>
      </div>

      {/* Interactive Plan Recommender */}
      <section className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-7 sm:p-10 space-y-8">
        <div className="flex items-start gap-3">
          <Sliders className="w-5 h-5 text-[#0B1F3A] mt-1 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0F1B2D]">
              {t.pricingPage.recTitle}
            </h2>
            <p className="text-sm text-[#0F1B2D]/70 mt-1">{t.pricingPage.recSub}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rec-size" className="block text-xs font-semibold text-[#0F1B2D] mb-1.5">
                {t.pricingPage.propSizeLabel}
              </label>
              <select
                id="rec-size"
                value={recInput.propertySize}
                onChange={(e) =>
                  setRecInput((prev) => ({
                    ...prev,
                    propertySize: e.target.value as RecommendationInput['propertySize'],
                  }))
                }
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {Object.entries(t.pricingPage.propSizeOpts).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rec-type" className="block text-xs font-semibold text-[#0F1B2D] mb-1.5">
                {t.pricingPage.propTypeLabel}
              </label>
              <select
                id="rec-type"
                value={recInput.propertyType}
                onChange={(e) =>
                  setRecInput((prev) => ({
                    ...prev,
                    propertyType: e.target.value as RecommendationInput['propertyType'],
                  }))
                }
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {Object.entries(t.pricingPage.propTypeOpts).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rec-count" className="block text-xs font-semibold text-[#0F1B2D] mb-1.5">
                {t.pricingPage.reqCountLabel}
              </label>
              <select
                id="rec-count"
                value={recInput.requirementsCount}
                onChange={(e) =>
                  setRecInput((prev) => ({ ...prev, requirementsCount: Number(e.target.value) }))
                }
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {t.pricingPage.reqCountOpts.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rec-freq" className="block text-xs font-semibold text-[#0F1B2D] mb-1.5">
                {t.pricingPage.freqLabel}
              </label>
              <select
                id="rec-freq"
                value={recInput.visitFrequency}
                onChange={(e) =>
                  setRecInput((prev) => ({
                    ...prev,
                    visitFrequency: e.target.value as RecommendationInput['visitFrequency'],
                  }))
                }
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {Object.entries(t.pricingPage.freqOpts).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="rec-budget" className="block text-xs font-semibold text-[#0F1B2D] mb-1.5">
                {t.pricingPage.careLabel}
              </label>
              <select
                id="rec-budget"
                value={recInput.budgetPreference}
                onChange={(e) =>
                  setRecInput((prev) => ({
                    ...prev,
                    budgetPreference: e.target.value as RecommendationInput['budgetPreference'],
                  }))
                }
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {Object.entries(t.pricingPage.careOpts).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0B1F3A] text-[#F9F7F2] p-6 space-y-4">
            <p className="text-xs font-semibold text-[#F5820D]">{t.pricingPage.recBadge}</p>
            <h3 className="font-serif text-2xl">{recommendedDisplayName}</h3>
            <p className="text-sm text-[#F9F7F2]/85 leading-relaxed">{recommendation.rationale}</p>
            <button
              type="button"
              onClick={() =>
                navigate('/book', {
                  serviceType:
                    recommendation.recommendedMode === 'membership' ? 'membership' : 'individual',
                  planName: recommendedPlanCanonical?.name || recommendation.recommendedPlanName,
                })
              }
              className="w-full py-3 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-sm font-semibold transition-colors"
            >
              {t.pricingPage.proceedWith(recommendedDisplayName)}
            </button>
          </div>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {membershipPlans.map((plan, idx) => {
          const amPlan = language === 'am' ? MEMBERSHIP_PLANS_AM[plan.id] : undefined;
          const planName = amPlan ? amPlan.name : plan.name;
          const audience = amPlan ? amPlan.audience : plan.audience;
          const billingCycle = amPlan ? amPlan.billingCycle : plan.billingCycle;
          const summary = amPlan ? amPlan.summary : plan.summary;
          const includedLabor = amPlan ? amPlan.includedLabor : plan.includedLabor;
          const terms = amPlan ? amPlan.termsAndExclusions : plan.termsAndExclusions;

          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 border flex flex-col justify-between space-y-6 ${
                idx === 1
                  ? 'bg-[#0B1F3A] text-[#F9F7F2] border-[#0B1F3A]'
                  : 'bg-white text-[#0F1B2D] border-[#0F1B2D]/12'
              }`}
            >
              <div className="space-y-4">
                <div>
                  <p
                    className={`text-xs font-medium ${
                      idx === 1 ? 'text-[#F5820D]' : 'text-[#0B1F3A]/70'
                    }`}
                  >
                    {audience}
                  </p>
                  <h2 className="font-serif text-2xl mt-1">{planName}</h2>
                </div>

                <div className="py-3 border-y border-current/12">
                  <p className="font-mono text-2xl font-semibold tabular-nums">
                    {formatEtb(plan.priceEtb, language)}
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      idx === 1 ? 'text-[#F9F7F2]/75' : 'text-[#0F1B2D]/65'
                    }`}
                  >
                    {t.pricingPage.billingLabel}: {billingCycle} ·{' '}
                    {plan.visitsPerYear
                      ? t.pricingPage.visitsLabel(plan.visitsPerYear, plan.visitDurationHours || 2)
                      : t.pricingPage.visitsConfigurable}
                  </p>
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    idx === 1 ? 'text-[#F9F7F2]/85' : 'text-[#0F1B2D]/75'
                  }`}
                >
                  {summary}
                </p>

                <div className="space-y-2">
                  <p className="text-xs font-semibold opacity-80">{t.pricingPage.includedLabor}</p>
                  <ul className="space-y-2 text-sm">
                    {includedLabor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx === 1 ? 'text-[#F5820D]' : 'text-[#0B1F3A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-current/12 space-y-1.5 text-xs opacity-80">
                  <p className="font-semibold">{t.pricingPage.termsExclusions}</p>
                  {terms.map((term) => (
                    <p key={term}>· {term}</p>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate('/book', { serviceType: 'membership', planName: plan.name })
                }
                className={`w-full py-3 rounded-full text-sm font-semibold transition-colors ${
                  idx === 1
                    ? 'bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5]'
                    : 'bg-[#0B1F3A] text-white hover:bg-[#15325B]'
                }`}
              >
                {t.pricingPage.enquirePlan(planName)}
              </button>
            </div>
          );
        })}
      </section>

      {/* Comparison Matrix */}
      <section className="space-y-4">
        <h2 className="font-serif text-3xl text-[#0F1B2D]">{t.pricingPage.comparisonTitle}</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#0F1B2D]/12 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3EFE6] text-[#0F1B2D] border-b border-[#0F1B2D]/10">
              <tr>
                <th className="py-3.5 px-5 font-semibold">{t.pricingPage.featureCol}</th>
                {membershipPlans.map((p) => {
                  const am = language === 'am' ? MEMBERSHIP_PLANS_AM[p.id] : undefined;
                  return (
                    <th key={p.id} className="py-3.5 px-5 font-semibold">
                      {am ? am.name : p.name}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0F1B2D]/10">
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.baseRate}</td>
                {membershipPlans.map((p) => (
                  <td key={p.id} className="py-3.5 px-5 font-mono tabular-nums">
                    {formatEtb(p.priceEtb, language)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.scheduledVisits}</td>
                {membershipPlans.map((p) => (
                  <td key={p.id} className="py-3.5 px-5 tabular-nums">
                    {p.visitsPerYear
                      ? t.pricingPage.rows.perYear(p.visitsPerYear)
                      : t.pricingPage.rows.configurable}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.visitDuration}</td>
                {membershipPlans.map((p) => (
                  <td key={p.id} className="py-3.5 px-5 tabular-nums">
                    {p.visitDurationHours
                      ? t.pricingPage.rows.hours(p.visitDurationHours)
                      : t.pricingPage.rows.configurable}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.priority}</td>
                {membershipPlans.map((p) => {
                  const am = language === 'am' ? MEMBERSHIP_PLANS_AM[p.id] : undefined;
                  return (
                    <td key={p.id} className="py-3.5 px-5">
                      {am ? am.schedulingPriority : p.schedulingPriority}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.inspections}</td>
                {membershipPlans.map((p) => (
                  <td key={p.id} className="py-3.5 px-5">
                    {p.inspectionIncluded
                      ? t.pricingPage.rows.included
                      : t.pricingPage.rows.optional}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.support}</td>
                {membershipPlans.map((p) => {
                  const am = language === 'am' ? MEMBERSHIP_PLANS_AM[p.id] : undefined;
                  return (
                    <td key={p.id} className="py-3.5 px-5">
                      {am ? am.supportChannel : p.supportChannel}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">{t.pricingPage.rows.additionalWork}</td>
                {membershipPlans.map((p) => {
                  const am = language === 'am' ? MEMBERSHIP_PLANS_AM[p.id] : undefined;
                  return (
                    <td key={p.id} className="py-3.5 px-5">
                      {am ? am.additionalDiscountNote : p.additionalDiscountNote}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
