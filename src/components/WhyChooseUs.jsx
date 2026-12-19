import { ShieldCheck, Clock, BadgeDollarSign, Users, Truck, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  ShieldCheck,
  Clock,
  BadgeDollarSign,
  Users,
  Truck,
  Globe,
};

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-badge">{t.whyChoose.badge}</span>
          <h2 className="section-heading">{t.whyChoose.title}</h2>
          <p className="mt-3 text-base text-slate-600">{t.whyChoose.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyChoose.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
