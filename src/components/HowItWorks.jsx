import { useLanguage } from '../context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-badge">{t.howItWorks.badge}</span>
          <h2 className="section-heading">{t.howItWorks.title}</h2>
          <p className="mt-3 text-base text-slate-600">{t.howItWorks.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.howItWorks.steps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-amber-400 hover:bg-white hover:shadow-card"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-lg font-extrabold text-amber-400 shadow-sm">
                {step.num}
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
