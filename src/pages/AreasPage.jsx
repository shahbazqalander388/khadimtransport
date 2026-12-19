import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import AreasGrid from '../components/AreasGrid';
import StatsBar from '../components/StatsBar';
import FinalCtaBanner from '../components/FinalCtaBanner';
import { useLanguage } from '../context/LanguageContext';

export default function AreasPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      <SeoHead
        title={
          lang === 'ar'
            ? 'مناطق الخدمة في جميع الإمارات السبع | خاتم موفرز'
            : 'UAE Service Areas – All 7 Emirates & Al Ain | Khatim Movers'
        }
        description={t.pages.areasSubtitle}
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
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold">{t.pages.areasTitle}</h1>
          <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl">
            {t.pages.areasSubtitle}
          </p>
        </div>
      </section>

      <AreasGrid showHeader={false} />
      <StatsBar />
      <FinalCtaBanner />
    </>
  );
}
