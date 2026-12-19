import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const { lang, t, brandName, telLink, whatsappLink, phoneDisplay, email, emailLink } = useLanguage();

  return (
    <footer className="bg-navy-950 text-slate-300 pb-24 lg:pb-0">
      <div className="container-page py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src={siteConfig.logoUrl}
                alt={brandName}
                className="h-14 w-auto max-w-[170px] rounded-xl bg-white object-contain p-1 shadow-md transition group-hover:scale-[1.02]"
              />
              <span className="text-xl font-extrabold text-white">{brandName}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{t.footer.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={telLink} className="btn-call py-2 px-3.5 text-xs">
                <Phone className="h-3.5 w-3.5" />
                <span dir="ltr">{phoneDisplay}</span>
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-2 px-3.5 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.nav.whatsapp}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-amber-400">{t.nav.home}</Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-amber-400">{t.nav.about}</Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-amber-400">{t.nav.services}</Link>
              </li>
              <li>
                <Link to="/services/parties-events-moving" className="transition hover:text-amber-400">
                  {t.servicesData['parties-events-moving'].title}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-amber-400">{t.nav.gallery}</Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-amber-400">{t.nav.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Emirates We Serve */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.emiratesServed}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {siteConfig.emirates.map((em) => (
                <li key={em.id}>
                  <Link to={em.route} className="inline-flex items-center gap-1.5 transition hover:text-amber-400">
                    <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span>{t.emiratesData[em.id].name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactInfo}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">{t.footer.callLabel}</div>
                  <a href={telLink} dir="ltr" className="font-bold text-white hover:text-amber-400">
                    {phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">{t.footer.emailLabel}</div>
                  <a href={emailLink} dir="ltr" className="font-medium text-white hover:text-amber-400 break-all">
                    {email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">{t.footer.hoursLabel}</div>
                  <div className="font-medium text-white">{t.footer.available247}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">{t.footer.addressLabel}</div>
                  <div className="font-medium text-white leading-snug">
                    {siteConfig.address[lang]}
                  </div>
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-bold text-amber-400 hover:text-amber-300"
                  >
                    {t.footer.directionsLink}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-xs text-slate-400">
          <p>{siteConfig.copyright[lang]}</p>
          <p className="font-medium text-slate-300">{t.trustPillars.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
