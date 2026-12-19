import SeoHead from '../components/SeoHead';
import HeroCarousel from '../components/HeroCarousel';
import AboutSection from '../components/AboutSection';
import ServicesGrid from '../components/ServicesGrid';
import StatsBar from '../components/StatsBar';
import AreasGrid from '../components/AreasGrid';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';
import GallerySection from '../components/GallerySection';
import FaqAccordion from '../components/FaqAccordion';
import FinalCtaBanner from '../components/FinalCtaBanner';

export default function HomePage() {
  return (
    <>
      <SeoHead />
      <HeroCarousel />
      <AboutSection showLink />
      <ServicesGrid showHeader />
      <StatsBar />
      <AreasGrid showHeader />
      <WhyChooseUs />
      <HowItWorks />
      <GallerySection showHeader />
      <FaqAccordion />
      <FinalCtaBanner />
    </>
  );
}
