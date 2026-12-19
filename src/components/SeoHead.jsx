import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function SeoHead({ title, description, faqs }) {
  const { lang, t } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const defaultTitle =
      lang === 'ar'
        ? `${siteConfig.brandName.ar} | ${siteConfig.tagline.ar}`
        : `${siteConfig.brandName.en} | ${siteConfig.tagline.en}`;
    const defaultDesc =
      lang === 'ar'
        ? 'خاتم موفرز تقدم خدمات نقل وتغليف وفك وتركيب الأثاث في جميع الإمارات السبع والعين. متاحون 24/7. اتصل أو واتساب: 0567276279.'
        : 'Khatim Movers offers reliable, affordable, and professional moving and packing services across all 7 UAE Emirates plus Al Ain. Open 24/7. Call or WhatsApp 0567276279.';

    document.title = title || defaultTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description || defaultDesc);

    const canonicalUrl = `${siteConfig.siteUrl}${pathname === '/' ? '/' : pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Update hreflang links dynamically
    const upsertHreflang = (hreflang) => {
      let el = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', canonicalUrl);
    };
    upsertHreflang('en');
    upsertHreflang('ar');
    upsertHreflang('x-default');

    // JSON-LD: MovingCompany + FAQPage
    const schemaId = 'khatim-jsonld-schema';
    const existing = document.getElementById(schemaId);
    if (existing) existing.remove();

    const movingCompanySchema = {
      '@context': 'https://schema.org',
      '@type': 'MovingCompany',
      name: 'Khatim Movers',
      alternateName: ['خاتم موفرز', 'شركة خاتم لنقل الأثاث'],
      url: siteConfig.siteUrl,
      logo: siteConfig.logoUrl,
      image: siteConfig.logoUrl,
      telephone: siteConfig.phoneIntl,
      email: siteConfig.email,
      priceRange: '$$',
      openingHours: siteConfig.openingHours.schema,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '89RX+HMF - Bu Shaghara - Hay Al Qasimiah',
        addressLocality: 'Sharjah',
        addressRegion: 'Sharjah',
        addressCountry: 'AE',
      },
      hasMap: siteConfig.googleMapsUrl,
      areaServed: [
        ...siteConfig.emirates.map((e) => ({ '@type': 'AdministrativeArea', name: e.schemaName })),
        { '@type': 'City', name: 'Al Ain' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Moving & Packing Services',
        itemListElement: siteConfig.services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: t.servicesData[s.id]?.title || s.slug,
            url: `${siteConfig.siteUrl}${s.route}`,
          },
        })),
      },
    };

    const faqList = faqs || t.faq.items;
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqList.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };

    const script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify([movingCompanySchema, faqSchema]);
    document.head.appendChild(script);
  }, [title, description, lang, pathname, faqs, t]);

  return null;
}
