import { Link } from 'react-router-dom';
import {
  Building2,
  Home,
  PartyPopper,
  PackageCheck,
  Wrench,
  MapPin,
  Truck,
  Warehouse,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

const iconMap = {
  Building2,
  Home,
  PartyPopper,
  PackageCheck,
  Wrench,
  MapPin,
  Truck,
  Warehouse,
};

export default function ServicesGrid({ showHeader = true }) {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="container-page">
        {showHeader && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-badge">{t.servicesSection.badge}</span>
            <h2 className="section-heading">{t.servicesSection.title}</h2>
            <p className="mt-3 text-base text-slate-600">{t.servicesSection.subtitle}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service) => {
            const Icon = iconMap[service.icon] || Truck;
            const info = t.servicesData[service.id];
            return (
              <Link
                key={service.id}
                to={service.route}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-lift"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-navy-950">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-navy-900 group-hover:text-navy-700">
                    {info.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{info.shortDesc}</p>
                </div>

                <div className="mt-5 text-sm font-bold text-amber-600 transition group-hover:text-amber-700">
                  {t.servicesSection.learnMore}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
