import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FinalCtaBanner() {
  const { t, telLink, whatsappLink, phoneDisplay } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 py-16 sm:py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_45%)]" />
      <div className="container-page relative z-10 text-center max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
          {t.finalCta.badge}
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {t.finalCta.title}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-200">{t.finalCta.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href={telLink} className="btn-call px-7 py-4 text-base font-extrabold shadow-lg shadow-amber-500/25">
            <Phone className="h-5 w-5" />
            <span dir="ltr">{phoneDisplay}</span>
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-7 py-4 text-base font-extrabold shadow-lg shadow-emerald-500/25"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
