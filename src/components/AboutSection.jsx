import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function AboutSection({ showLink = true }) {
  const { t, brandName } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image */}
          <div className="lg:col-span-6 relative">
            <div className="overflow-hidden rounded-3xl shadow-lift border border-slate-100">
              <img
                src={siteConfig.images.packing}
                alt={brandName}
                className="h-[340px] sm:h-[420px] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-5 end-4 sm:end-8 rounded-2xl bg-navy-900 px-6 py-4 text-white shadow-lift border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                {t.about.experienceBadge}
              </div>
              <div className="text-xs font-semibold text-slate-200 max-w-[140px]">
                {t.about.experienceLabel}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6 pt-4 lg:pt-0">
            <span className="section-badge">{t.about.badge}</span>
            <h2 className="section-heading">{t.about.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.about.description}</p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.about.description2}</p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.about.bullets.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-navy-900 border border-slate-100"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {showLink && (
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-navy-900 transition hover:text-amber-600"
                >
                  {t.about.cta}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
