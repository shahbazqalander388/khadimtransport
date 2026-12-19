import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ServicesGrid from '../components/ServicesGrid';
import HowItWorks from '../components/HowItWorks';
import FinalCtaBanner from '../components/FinalCtaBanner';
import { useLanguage } from '../context/LanguageContext';

export default function ServicesPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      <SeoHead
        title={
          lang === 'ar'
            ? 'جميع خدمات نقل وتغليف الأثاث | خاتم موفرز'
            : 'Moving & Packing Services UAE | Khatim Movers'
        }
        description={t.pages.servicesSubtitle}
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
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">{t.pages.servicesTitle}</h1>
          <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl">
            {t.pages.servicesSubtitle}
          </p>
        </div>
      </section>

      <ServicesGrid showHeader={false} />
      <HowItWorks />
      <FinalCtaBanner />
    </>
  );
}
