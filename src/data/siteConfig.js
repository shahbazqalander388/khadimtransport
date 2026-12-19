export const siteConfig = {
  brandName: {
    en: 'Khatim Movers',
    ar: 'خاتم موفرز',
  },
  legalName: {
    en: 'Khatim Movers',
    ar: 'شركة خاتم لنقل الأثاث',
  },
  tagline: {
    en: 'We move Homes, Offices & Villas – All over UAE!',
    ar: 'ننقل المنازل والمكاتب والفلل – في جميع أنحاء الإمارات!',
  },
  siteUrl: 'https://khatimmovers.ae',
  logoUrl:
    'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693541/WhatsApp_Image_2026-12-19_at_1.28.51_PM_sjkdbt.jpg',
  phoneDisplay: '0567276279',
  phoneIntl: '+971567276279',
  telLink: 'tel:+971567276279',
  email: 'khakhtim@gmail.com',
  emailLink: 'mailto:khakhtim@gmail.com',
  address: {
    en: '89RX+HMF - Bu Shaghara - Hay Al Qasimiah - Sharjah - United Arab Emirates',
    ar: '89RX+HMF - بو شغارة - حي القاسمية - الشارقة - الإمارات العربية المتحدة',
    shortEn: 'Bu Shaghara, Hay Al Qasimiah, Sharjah',
    shortAr: 'بو شغارة، حي القاسمية، الشارقة',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=89RX%2BHMF%20Bu%20Shaghara%20Hay%20Al%20Qasimiah%20Sharjah%20United%20Arab%20Emirates',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=89RX%2BHMF%20Bu%20Shaghara%20Hay%20Al%20Qasimiah%20Sharjah%20United%20Arab%20Emirates&t=&z=15&ie=UTF8&iwloc=&output=embed',
  whatsappNumber: '971567276279',
  whatsappText: {
    en: 'Hello Khatim Movers, I would like a free quote for moving services in UAE.',
    ar: 'مرحباً خاتم موفرز، أود الحصول على عرض سعر مجاني لخدمات نقل الأثاث في الإمارات.',
  },
  getWhatsappLink(lang = 'en', customText) {
    const message = customText || this.whatsappText[lang] || this.whatsappText.en;
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
  openingHours: {
    schema: 'Mo-Su 00:00-23:59',
    en: 'Open 24/7 (Weekends & Holidays)',
    ar: 'متاح 24/7 (بما في ذلك العطلات)',
    shortEn: 'Open 24/7 · All UAE',
    shortAr: 'متاح 24/7 · جميع الإمارات',
  },
  copyright: {
    en: '© 2026 Khatim Movers. All rights reserved.',
    ar: '© 2026 خاتم موفرز. جميع الحقوق محفوظة.',
  },
  images: {
    heroHome: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693582/WhatsApp_Image_2026-12-19_at_8.13.39_PM_qyi9j4.jpg',
    packing: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693568/WhatsApp_Image_2026-12-19_at_8.13.39_PM_2_ax6euw.jpg',
    carpentry: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693534/WhatsApp_Image_2026-12-19_at_8.13.40_PM_mg9wgq.jpg',
    events: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693576/WhatsApp_Image_2026-12-19_at_8.13.38_PM_ym6avh.jpg',
    truck: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693534/WhatsApp_Image_2026-12-19_at_8.13.39_PM_1_vsejur.jpg',
    office: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693568/WhatsApp_Image_2026-12-19_at_8.13.37_PM_quaxi8.jpg',
  },
  services: [
    {
      id: 'home-office-shifting',
      slug: 'home-office-shifting',
      route: '/services/home-office-shifting',
      icon: 'Building2',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'villas-apartment-shifting',
      slug: 'villas-apartment-shifting',
      route: '/services/villas-apartment-shifting',
      icon: 'Home',
      image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'parties-events-moving',
      slug: 'parties-events-moving',
      route: '/services/parties-events-moving',
      icon: 'PartyPopper',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'packing-unpacking',
      slug: 'packing-unpacking',
      route: '/services/packing-unpacking',
      icon: 'PackageCheck',
      image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'dismantling-refixing',
      slug: 'dismantling-refixing',
      route: '/services/dismantling-refixing',
      icon: 'Wrench',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'local-moving',
      slug: 'local-moving',
      route: '/services/local-moving',
      icon: 'MapPin',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'loading-unloading-truck-rental',
      slug: 'loading-unloading-truck-rental',
      route: '/services/loading-unloading-truck-rental',
      icon: 'Truck',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'warehouse-storage-moving',
      slug: 'warehouse-storage-moving',
      route: '/services/warehouse-storage-moving',
      icon: 'Warehouse',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  emirates: [
    {
      id: 'dubai',
      slug: 'dubai',
      route: '/movers-in-dubai',
      schemaName: 'Dubai',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'abu-dhabi',
      slug: 'abu-dhabi',
      route: '/movers-in-abu-dhabi',
      schemaName: 'Abu Dhabi',
      image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'sharjah',
      slug: 'sharjah',
      route: '/movers-in-sharjah',
      schemaName: 'Sharjah',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'ajman',
      slug: 'ajman',
      route: '/movers-in-ajman',
      schemaName: 'Ajman',
      image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'umm-al-quwain',
      slug: 'umm-al-quwain',
      route: '/movers-in-umm-al-quwain',
      schemaName: 'Umm Al Quwain',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'ras-al-khaimah',
      slug: 'ras-al-khaimah',
      route: '/movers-in-ras-al-khaimah',
      schemaName: 'Ras Al Khaimah',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'fujairah',
      slug: 'fujairah',
      route: '/movers-in-fujairah',
      schemaName: 'Fujairah',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  galleryItems: [
    {
      id: 'g1',
      image: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693568/WhatsApp_Image_2026-12-19_at_8.13.37_PM_quaxi8.jpg',
      category: 'storage',
    },
    {
      id: 'g2',
      image: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693576/WhatsApp_Image_2026-12-19_at_8.13.38_PM_ym6avh.jpg',
      category: 'services',
    },
    {
      id: 'g3',
      image: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693582/WhatsApp_Image_2026-12-19_at_8.13.39_PM_qyi9j4.jpg',
      category: 'villa',
    },
    {
      id: 'g4',
      image: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693568/WhatsApp_Image_2026-12-19_at_8.13.39_PM_2_ax6euw.jpg',
      category: 'packing',
    },
    {
      id: 'g5',
      image: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693534/WhatsApp_Image_2026-12-19_at_8.13.40_PM_mg9wgq.jpg',
      category: 'fleet',
    },
    {
      id: 'g6',
      image: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1797693534/WhatsApp_Image_2026-12-19_at_8.13.39_PM_1_vsejur.jpg',
      category: 'residential',
    },
  ],
};
