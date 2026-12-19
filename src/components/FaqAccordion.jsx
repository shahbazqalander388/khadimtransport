import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FaqAccordion() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page max-w-4xl">
        <div className="text-center mb-12">
          <span className="section-badge">{t.faq.badge}</span>
          <h2 className="section-heading">{t.faq.title}</h2>
          <p className="mt-3 text-base text-slate-600">{t.faq.subtitle}</p>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition ${
                  isOpen
                    ? 'border-navy-700/30 bg-navy-50/60 shadow-card'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-bold text-navy-900 sm:text-base text-sm"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm sm:text-[15px] leading-relaxed text-slate-600 border-t border-slate-200/60 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
