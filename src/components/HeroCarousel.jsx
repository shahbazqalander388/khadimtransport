import { useState, useEffect, useCallback } from 'react';
import { Phone, MessageCircle, ChevronLeft, ChevronRight, ShieldCheck, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HeroCarousel() {
  const { t, telLink, whatsappLink, phoneDisplay, isRtl } = useLanguage();
  const slides = t.heroSlides;
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* Subtle blurred ambient background from current slide */}
      <div className="relative min-h-[560px] sm:min-h-[600px] lg:min-h-[640px] flex items-center">
        {slides.map((item, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === current ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            }`}
          >
            <img
              src={item.image}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-center scale-110 blur-md opacity-25"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/85 rtl:bg-gradient-to-l" />
          </div>
        ))}

        {/* Content */}
        <div className="container-page relative z-10 py-12 sm:py-16 lg:py-20 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-1.5 text-xs sm:text-sm font-bold text-amber-300 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                {slide.badge}
              </span>

              <h1 className="mt-5 text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.12] tracking-tight text-white">
                {slide.title}
              </h1>

              <p className="mt-3 text-lg sm:text-2xl font-bold text-amber-400">
                {slide.subtitle}
              </p>

              <p className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-200 max-w-xl">
                {slide.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={telLink}
                  className="btn-call px-6 py-3.5 text-sm sm:text-base font-extrabold shadow-lg shadow-amber-500/25"
                >
                  <Phone className="h-5 w-5" />
                  <span dir="ltr">{phoneDisplay}</span>
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp px-6 py-3.5 text-sm sm:text-base font-extrabold shadow-lg shadow-emerald-500/25"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.nav.whatsapp}</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-bold text-white backdrop-blur-sm">
                  <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>{t.heroFloatingBadges.top} · {t.heroFloatingBadges.topSub}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-bold text-white backdrop-blur-sm">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{t.heroFloatingBadges.bottom} · {t.heroFloatingBadges.bottomSub}</span>
                </span>
              </div>
            </div>

            {/* Right Framed Showcase Image (uncropped, sharp) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px]">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-amber-400/50 bg-white shadow-2xl shadow-navy-950/60 p-1.5">
                  {slides.map((item, idx) => (
                    <img
                      key={idx}
                      src={item.image}
                      alt={item.title}
                      className={`absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] rounded-xl object-contain bg-white transition-opacity duration-700 ease-out ${
                        idx === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={isRtl ? next : prev}
          aria-label="Previous slide"
          className="hidden sm:inline-flex absolute start-3 lg:start-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur-sm transition hover:bg-amber-500 hover:border-amber-500 hover:text-navy-950"
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <button
          type="button"
          onClick={isRtl ? prev : next}
          aria-label="Next slide"
          className="hidden sm:inline-flex absolute end-3 lg:end-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy-950/60 text-white backdrop-blur-sm transition hover:bg-amber-500 hover:border-amber-500 hover:text-navy-950"
        >
          <ChevronRight className="h-5 w-5 rtl:rotate-180" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === current ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
