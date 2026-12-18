import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { DEFAULT_FAQS, DEFAULT_FAQS_AM } from '../data/defaultSiteConfig.ts';

export function FaqsPage() {
  const { navigate, siteData, language, t } = useApp();
  const { faqs } = siteData;

  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const localizedFaqs = useMemo(() => {
    if (language !== 'am') return faqs;
    return faqs.map((item, idx) => {
      const defIdx = DEFAULT_FAQS.findIndex((d) => d.question === item.question);
      const amMatch = defIdx >= 0 ? DEFAULT_FAQS_AM[defIdx] : DEFAULT_FAQS_AM[idx];
      return defIdx >= 0 || faqs.length === DEFAULT_FAQS.length ? amMatch || item : item;
    });
  }, [faqs, language]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return localizedFaqs;
    return localizedFaqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q),
    );
  }, [localizedFaqs, query]);

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">{t.faqsPage.eyebrow}</p>
        <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.08] text-[#0F1B2D]">
          {t.faqsPage.title}
        </h1>
        <div className="relative max-w-md pt-2">
          <Search
            className="w-4 h-4 text-[#0F1B2D]/45 absolute left-3.5 top-1/2 translate-y-[-15%]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.faqsPage.searchPlaceholder}
            aria-label={t.faqsPage.searchPlaceholder}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#0F1B2D]/15 text-sm"
          />
        </div>
      </div>

      <div className="divide-y divide-[#0F1B2D]/12 border-y border-[#0F1B2D]/12">
        {filtered.map((faq, idx) => (
          <div key={faq.question} className="py-5">
            <button
              type="button"
              aria-expanded={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-start justify-between gap-4 text-left"
            >
              <div>
                <span className="text-xs font-medium text-[#B45309] block mb-1">
                  {faq.category}
                </span>
                <span className="font-serif text-xl text-[#0F1B2D]">{faq.question}</span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0F1B2D]/60 shrink-0 mt-1 transition-transform ${
                  openIndex === idx ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openIndex === idx && (
              <p className="mt-3 text-sm sm:text-base text-[#0F1B2D]/75 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.faqsPage.stillTitle}</h2>
          <p className="text-sm text-[#0F1B2D]/70">{t.faqsPage.stillSub}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-5 py-2.5 rounded-full border border-[#0B1F3A]/25 bg-white text-xs font-semibold text-[#0B1F3A]"
          >
            {t.faqsPage.contactBtn}
          </button>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
          >
            {t.faqsPage.bookBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
