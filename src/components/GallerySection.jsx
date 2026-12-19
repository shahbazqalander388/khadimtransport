import { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function GallerySection({ showHeader = true }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.classList.add('scroll-locked');
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.galleryItems.map((item) => {
            const caption = t.gallery.captions[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected({ ...item, caption })}
                className="group relative overflow-hidden rounded-2xl bg-navy-900 shadow-card focus:outline-none focus:ring-2 focus:ring-amber-500 text-start"
              >
                <img
                  src={item.image}
                  alt={caption}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent opacity-80 transition group-hover:opacity-95" />
                <div className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm opacity-0 transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-bold text-white">{caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm overscroll-contain"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-navy-900 shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={t.gallery.close}
              className="absolute top-3 end-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-white transition hover:bg-amber-500 hover:text-navy-950"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.caption}
              className="max-h-[75vh] w-full object-contain bg-navy-950"
            />
            <div className="p-4 text-center text-sm sm:text-base font-bold text-white">
              {selected.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
