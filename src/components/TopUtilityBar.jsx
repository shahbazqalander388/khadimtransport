import { Phone, Mail, Clock, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function TopUtilityBar() {
  const { lang, toggleLang, telLink, phoneDisplay, email, emailLink, t } = useLanguage();

  return (
    <div className="bg-navy-950 text-slate-200 border-b border-white/10 text-xs sm:text-[13px]">
      <div className="container-page flex items-center justify-center sm:justify-between gap-3 py-2">
        <div className="flex items-center gap-x-5 gap-y-1">
          <a
            href={telLink}
            className="inline-flex items-center gap-1.5 text-sm sm:text-[13px] font-bold text-white sm:text-amber-400 transition hover:text-amber-300"
            dir="ltr"
          >
            <Phone className="h-3.5 w-3.5 text-amber-400" />
            <span>{phoneDisplay}</span>
          </a>
          <a
            href={emailLink}
            className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 transition hover:text-white"
            dir="ltr"
          >
            <Mail className="h-3.5 w-3.5 text-amber-400" />
            <span>{email}</span>
          </a>
          <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
            <Clock className="h-3.5 w-3.5 text-emerald-400" />
            <span>{lang === 'ar' ? siteConfig.openingHours.shortAr : siteConfig.openingHours.shortEn}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle language between English and Arabic"
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold text-navy-950 shadow-sm transition hover:bg-amber-300"
        >
          <Globe className="hidden sm:inline h-3.5 w-3.5" />
          <span>{t.switchLabel}</span>
        </button>
      </div>
    </div>
  );
}
