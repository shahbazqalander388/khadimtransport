import { useLanguage } from '../context/LanguageContext';

export default function StatsBar() {
  const { t } = useLanguage();

  return (
    <section className="bg-navy-900 py-12 sm:py-14 text-white">
      <div className="container-page">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          {t.stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-6 backdrop-blur-sm"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-semibold text-slate-200">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
