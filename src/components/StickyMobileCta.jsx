import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function StickyMobileCta() {
  const { telLink, whatsappLink, phoneDisplay } = useLanguage();

  return (
    <div className="lg:hidden">
      {/* Bottom-Left Floating Call Button */}
      <a
        href={telLink}
        aria-label={`Call Khatim Movers ${phoneDisplay}`}
        className="fixed bottom-5 left-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_6px_20px_rgba(220,38,38,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <Phone className="h-6 w-6 fill-white/10" />
      </a>

      {/* Bottom-Right Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <MessageCircle className="h-7 w-7 fill-white/10" />
      </a>
    </div>
  );
}
