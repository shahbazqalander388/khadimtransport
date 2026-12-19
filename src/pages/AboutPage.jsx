import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import AboutSection from '../components/AboutSection';
import StatsBar from '../components/StatsBar';
import WhyChooseUs from '../components/WhyChooseUs';
import FinalCtaBanner from '../components/FinalCtaBanner';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      <SeoHead
        title={
          lang === 'ar'
            ? 'من نحن | خاتم موفرز لنقل الأثاث في الإمارات'
            : 'About Us | Khatim Movers – UAE Moving & Packing Company'
        }
        description={t.aboutPage.missionText}
      />

      <section className="bg-navy-900 py-14 sm:py-16 text-white">
        <div className="container-page">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{t.pages.backHome}</span>
          </Link>
          <span className="mt-4 block w-fit rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-amber-300">
            {t.aboutPage.badge}
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold">{t.aboutPage.title}</h1>
          <p className="mt-3 text-lg text-slate-200 max-w-2xl">{t.aboutPage.subtitle}</p>
        </div>
      </section>

      <AboutSection showLink={false} />

      <section className="py-14 bg-slate-50">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900">
              {t.aboutPage.missionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.aboutPage.missionText}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.aboutPage.values.map((v, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                <h3 className="mt-3 text-base font-extrabold text-navy-900">{v.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />
      <WhyChooseUs />
      <FinalCtaBanner />
    </>
  );
}
