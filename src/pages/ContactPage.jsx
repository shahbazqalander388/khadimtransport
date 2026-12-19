import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, MessageCircle, Mail, Clock, MapPin } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import AreasGrid from '../components/AreasGrid';
import FaqAccordion from '../components/FaqAccordion';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function ContactPage() {
  const { lang, t, telLink, whatsappLink, phoneDisplay, email, emailLink } = useLanguage();

  return (
    <>
      <SeoHead
        title={
          lang === 'ar'
            ? 'اتصل بنا | خاتم موفرز – 0567276279 (متاح 24/7)'
            : 'Contact Khatim Movers | Call or WhatsApp 0567276279 (24/7)'
        }
        description={t.contactPage.subtitle}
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
          <span className="mt-4 block w-fit rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-amber-300">
            {t.contactPage.badge}
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold">{t.contactPage.title}</h1>
          <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container-page">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Call Card */}
            <a
              href={telLink}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-navy-950">
                <Phone className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-navy-900">
                {t.contactPage.callCardTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{t.contactPage.callCardDesc}</p>
              <div dir="ltr" className="mt-4 text-lg font-extrabold text-amber-600 group-hover:underline">
                {phoneDisplay}
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-navy-900">
                {t.contactPage.waCardTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{t.contactPage.waCardDesc}</p>
              <div className="mt-4 text-lg font-extrabold text-emerald-600 group-hover:underline">
                {t.nav.whatsapp} →
              </div>
            </a>

            {/* Email Card */}
            <a
              href={emailLink}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-navy-600 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-amber-400">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-navy-900">
                {t.contactPage.emailCardTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{t.contactPage.emailCardDesc}</p>
              <div dir="ltr" className="mt-4 text-sm font-extrabold text-navy-900 break-all group-hover:underline">
                {email}
              </div>
            </a>

            {/* Hours Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-100 text-navy-900">
                <Clock className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-navy-900">
                {t.contactPage.hoursCardTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{t.contactPage.hoursCardDesc}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-600">
                <MapPin className="h-4 w-4" />
                <span>{lang === 'ar' ? siteConfig.openingHours.shortAr : siteConfig.openingHours.shortEn}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed Section */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="section-badge">{t.contactPage.mapBadge}</span>
              <h2 className="section-heading">{t.contactPage.mapTitle}</h2>
              <p className="mt-2 inline-flex items-start gap-2 text-sm sm:text-base text-slate-600">
                <MapPin className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <span>{siteConfig.address[lang]}</span>
              </p>
            </div>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy shrink-0"
            >
              <MapPin className="h-4 w-4 text-amber-400" />
              <span>{t.contactPage.openInMaps}</span>
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lift bg-slate-100">
            <iframe
              title="Khatim Movers Sharjah Location"
              src={siteConfig.googleMapsEmbedUrl}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-[340px] sm:h-[420px]"
            />
          </div>
        </div>
      </section>

      <AreasGrid showHeader />
      <FaqAccordion />
    </>
  );
}
