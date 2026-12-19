import { useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function GallerySection({ showHeader = true }) {
  const { t, telLink, whatsappLink } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(null);

  const items = siteConfig.galleryItems.map((item) => {
    const details = t.gallery.items?.[item.id] || {};
    return {
      ...item,
      categoryLabel: details.category || '',
      title: details.title || t.gallery.captions?.[item.id] || '',
      description: details.description || '',
    };
  });

  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx - 1 + items.length) % items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    if (selectedIndex !== null) {
      document.body.classList.add('scroll-locked');
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, showPrev, showNext]);

  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="container-page">
        {showHeader && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-badge">{t.gallery.badge}</span>
            <h2 className="section-heading">{t.gallery.title}</h2>
            <p className="mt-3 text-base text-slate-600">{t.gallery.subtitle}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-lift"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="relative block w-full overflow-hidden bg-slate-100 aspect-square focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500"
                aria-label={`${t.gallery.viewFull}: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/15" />
                {item.categoryLabel && (
                  <span className="absolute top-3 start-3 rounded-full bg-navy-900/90 px-3 py-1 text-[11px] font-bold text-amber-400 shadow-sm backdrop-blur-sm">
                    {item.categoryLabel}
                  </span>
                )}
                <span className="absolute bottom-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-md opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:bg-amber-500 group-hover:text-navy-950">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base sm:text-lg font-extrabold text-navy-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-800 transition hover:text-amber-600"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>{t.gallery.viewFull}</span>
                  </button>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 transition hover:text-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.gallery.requestQuote}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-sm overscroll-contain"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative max-w-5xl w-full overflow-hidden rounded-2xl bg-navy-900 shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={t.gallery.close}
              className="absolute top-3 end-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/85 text-white border border-white/15 transition hover:bg-amber-500 hover:text-navy-950"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-navy-950 min-h-[280px]">
              <button
                type="button"
                onClick={showPrev}
                aria-label={t.gallery.prev}
                className="absolute start-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-white border border-white/15 transition hover:bg-amber-500 hover:text-navy-950"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>

              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[68vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label={t.gallery.next}
                className="absolute end-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-white border border-white/15 transition hover:bg-amber-500 hover:text-navy-950"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-navy-900 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="max-w-2xl">
                  {selected.categoryLabel && (
                    <span className="inline-block rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-400 mb-2">
                      {selected.categoryLabel}
                    </span>
                  )}
                  <h3 className="text-lg font-extrabold text-white">{selected.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selected.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a href={telLink} className="btn-call py-2.5 px-4 text-xs">
                    <Phone className="h-4 w-4" />
                    <span>{t.nav.callNow}</span>
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp py-2.5 px-4 text-xs"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.nav.whatsapp}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
