import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, MessageCircle } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ServicesGrid from '../components/ServicesGrid';
import FaqAccordion from '../components/FaqAccordion';
import FinalCtaBanner from '../components/FinalCtaBanner';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function AreaDetailPage({ emirateId }) {
  const { t, telLink, whatsappLink, phoneDisplay } = useLanguage();
  const emirate = siteConfig.emirates.find((e) => e.id === emirateId);
  const info = t.emiratesData[emirateId];

  if (!emirate || !info) return null;

  const others = siteConfig.emirates.filter((e) => e.id !== emirateId);

  return (
    <>
      <SeoHead title={info.seoTitle} description={info.seoDesc} />

      <section className="relative bg-navy-950 py-14 sm:py-20 text-white overflow-hidden">
        <img
          src={emirate.image}
          alt={info.title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/70" />
        <div className="container-page relative z-10">
          <Link
            to="/areas"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{t.pages.areasTitle}</span>
          </Link>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold max-w-3xl">{info.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl">{info.fullDesc}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={telLink} className="btn-call px-6 py-3.5 font-extrabold">
              <Phone className="h-4 w-4" />
              <span dir="ltr">{phoneDisplay}</span>
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-6 py-3.5 font-extrabold"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.nav.whatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-extrabold text-navy-900">
                {t.pages.neighborhoodsCovered}
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {info.neighborhoods.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-900"
                  >
                    <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-lift">
                <h3 className="text-xl font-extrabold">{t.pages.readyToBookTitle}</h3>
                <p className="mt-2 text-sm text-slate-300">{t.pages.readyToBookSub}</p>
                <div className="mt-5 flex flex-col gap-3">
                  <a href={telLink} className="btn-call w-full py-3">
                    <Phone className="h-4 w-4" />
                    <span dir="ltr">{phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full py-3"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.nav.whatsapp}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-base font-extrabold text-navy-900">{t.pages.otherEmirates}</h3>
                <ul className="mt-3 space-y-1.5">
                  {others.map((em) => (
                    <li key={em.id}>
                      <Link
                        to={em.route}
                        className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-amber-600"
                      >
                        {t.emiratesData[em.id].name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ServicesGrid showHeader />
      <FaqAccordion />
      <FinalCtaBanner />
    </>
  );
}
