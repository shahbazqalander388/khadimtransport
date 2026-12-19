import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function AreasGrid({ showHeader = true }) {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page">
        {showHeader && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-badge">{t.areasSection.badge}</span>
            <h2 className="section-heading">{t.areasSection.title}</h2>
            <p className="mt-3 text-base text-slate-600">{t.areasSection.subtitle}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.emirates.map((em) => {
            const info = t.emiratesData[em.id];
            return (
              <Link
                key={em.id}
                to={em.route}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-navy-700 hover:bg-navy-900 hover:shadow-lift"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-navy-950">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-navy-900 transition group-hover:text-white">
                    {info.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 transition group-hover:text-slate-300">
                    {info.shortDesc}
                  </p>
                </div>
                <div className="mt-5 text-sm font-bold text-navy-900 transition group-hover:text-amber-400">
                  {t.areasSection.viewArea}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
