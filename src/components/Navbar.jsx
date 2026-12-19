import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const { t, brandName, telLink, whatsappLink, phoneDisplay, lang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const servicesRef = useRef(null);
  const areasRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setAreasOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => {
      document.body.classList.remove('scroll-locked');
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) setServicesOpen(false);
      if (areasRef.current && !areasRef.current.contains(e.target)) setAreasOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 shadow-soft backdrop-blur-md border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src={siteConfig.logoUrl}
            alt={brandName}
            className="h-11 sm:h-12 w-auto max-w-[140px] sm:max-w-[160px] rounded-xl border border-slate-200/90 bg-white object-contain p-0.5 shadow-sm transition group-hover:shadow-md"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-navy-900">
              {brandName}
            </span>
            <span className="text-[11px] font-semibold text-amber-600">
              {lang === 'ar' ? 'نقل وتغليف الأثاث' : 'UAE Moving & Packing'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold text-slate-700">
          <Link
            to="/"
            className={`rounded-lg px-3 py-2 transition hover:bg-navy-50 hover:text-navy-900 ${
              isActive('/') ? 'text-navy-900 bg-navy-50' : ''
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            to="/about"
            className={`rounded-lg px-3 py-2 transition hover:bg-navy-50 hover:text-navy-900 ${
              isActive('/about') ? 'text-navy-900 bg-navy-50' : ''
            }`}
          >
            {t.nav.about}
          </Link>

          {/* Services Dropdown */}
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 transition hover:bg-navy-50 hover:text-navy-900 ${
                location.pathname.startsWith('/services') ? 'text-navy-900 bg-navy-50' : ''
              }`}
            >
              <span>{t.nav.services}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && (
              <div className="absolute top-full start-0 pt-2 w-72 z-50">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-lift">
                  {siteConfig.services.map((service) => (
                    <Link
                      key={service.id}
                      to={service.route}
                      className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-navy-50 hover:text-navy-900"
                    >
                      {t.servicesData[service.id].title}
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-slate-100 pt-1">
                    <Link
                      to="/services"
                      className="block rounded-xl px-3.5 py-2 text-xs font-bold text-amber-600 transition hover:bg-amber-50"
                    >
                      {t.nav.allServices}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Areas Dropdown */}
          <div
            ref={areasRef}
            className="relative"
            onMouseEnter={() => setAreasOpen(true)}
            onMouseLeave={() => setAreasOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAreasOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 transition hover:bg-navy-50 hover:text-navy-900 ${
                location.pathname.startsWith('/movers-in-') || location.pathname === '/areas'
                  ? 'text-navy-900 bg-navy-50'
                  : ''
              }`}
            >
              <span>{t.nav.areas}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${areasOpen ? 'rotate-180' : ''}`} />
            </button>
            {areasOpen && (
              <div className="absolute top-full start-0 pt-2 w-60 z-50">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-lift">
                  {siteConfig.emirates.map((em) => (
                    <Link
                      key={em.id}
                      to={em.route}
                      className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-navy-50 hover:text-navy-900"
                    >
                      {t.emiratesData[em.id].name}
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-slate-100 pt-1">
                    <Link
                      to="/areas"
                      className="block rounded-xl px-3.5 py-2 text-xs font-bold text-amber-600 transition hover:bg-amber-50"
                    >
                      {t.nav.allAreas}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            className={`rounded-lg px-3 py-2 transition hover:bg-navy-50 hover:text-navy-900 ${
              isActive('/gallery') ? 'text-navy-900 bg-navy-50' : ''
            }`}
          >
            {t.nav.gallery}
          </Link>
          <Link
            to="/contact"
            className={`rounded-lg px-3 py-2 transition hover:bg-navy-50 hover:text-navy-900 ${
              isActive('/contact') ? 'text-navy-900 bg-navy-50' : ''
            }`}
          >
            {t.nav.contact}
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a href={telLink} className="btn-call px-4 py-2.5 text-xs xl:text-sm">
            <Phone className="h-4 w-4" />
            <span>{t.nav.callNow}</span>
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-4 py-2.5 text-xs xl:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex lg:hidden items-center justify-center rounded-xl bg-navy-900 p-2.5 text-white shadow-sm transition hover:bg-navy-800"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden absolute inset-x-0 top-full z-50 border-t border-slate-200 bg-white max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain touch-pan-y shadow-lift pb-24">
            <div className="container-page py-4 space-y-2">
              <Link to="/" className="block rounded-xl px-3.5 py-2.5 font-semibold text-navy-900 hover:bg-navy-50">
                {t.nav.home}
              </Link>
              <Link to="/about" className="block rounded-xl px-3.5 py-2.5 font-semibold text-navy-900 hover:bg-navy-50">
                {t.nav.about}
              </Link>

              <div className="rounded-xl bg-slate-50 p-2">
                <div className="px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.nav.services}
                </div>
                <div className="grid grid-cols-1 gap-0.5">
                  {siteConfig.services.map((s) => (
                    <Link
                      key={s.id}
                      to={s.route}
                      className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:text-navy-900"
                    >
                      {t.servicesData[s.id].title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-2">
                <div className="px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.nav.areas}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {siteConfig.emirates.map((em) => (
                    <Link
                      key={em.id}
                      to={em.route}
                      className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:text-navy-900"
                    >
                      {t.emiratesData[em.id].name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link to="/gallery" className="block rounded-xl px-3.5 py-2.5 font-semibold text-navy-900 hover:bg-navy-50">
                {t.nav.gallery}
              </Link>
              <Link to="/contact" className="block rounded-xl px-3.5 py-2.5 font-semibold text-navy-900 hover:bg-navy-50">
                {t.nav.contact}
              </Link>

              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-200">
                <a href={telLink} className="btn-call w-full py-3" dir="ltr">
                  <Phone className="h-4 w-4" />
                  <span>{phoneDisplay}</span>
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
          </div>
        </>
      )}
    </header>
  );
}
