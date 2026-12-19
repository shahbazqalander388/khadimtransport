import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { siteConfig } from './data/siteConfig';
import TopUtilityBar from './components/TopUtilityBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyMobileCta from './components/StickyMobileCta';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AreasPage from './pages/AreasPage';
import AreaDetailPage from './pages/AreaDetailPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-slate-800">
          <TopUtilityBar />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              {siteConfig.services.map((service) => (
                <Route
                  key={service.id}
                  path={service.route}
                  element={<ServiceDetailPage serviceId={service.id} />}
                />
              ))}
              <Route path="/areas" element={<AreasPage />} />
              {siteConfig.emirates.map((em) => (
                <Route
                  key={em.id}
                  path={em.route}
                  element={<AreaDetailPage emirateId={em.id} />}
                />
              ))}
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <StickyMobileCta />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
