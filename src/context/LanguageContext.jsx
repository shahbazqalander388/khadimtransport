import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations';
import { siteConfig } from '../data/siteConfig';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('khatim_lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('khatim_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  const value = useMemo(() => {
    const t = translations[lang];
    return {
      lang,
      setLang,
      toggleLang,
      isRtl: lang === 'ar',
      t,
      brandName: siteConfig.brandName[lang],
      legalName: siteConfig.legalName[lang],
      tagline: siteConfig.tagline[lang],
      whatsappLink: siteConfig.getWhatsappLink(lang),
      telLink: siteConfig.telLink,
      phoneDisplay: siteConfig.phoneDisplay,
      email: siteConfig.email,
      emailLink: siteConfig.emailLink,
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
