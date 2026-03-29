import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ThingsToDoSection from '@/components/ThingsToDoSection';
import DiscoverSection from '@/components/DiscoverSection';
import GallerySection from '@/components/GallerySection';
import MapSection from '@/components/MapSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-navy-900">
      <Navbar />
      <HeroSection />
      <ThingsToDoSection />
      <DiscoverSection />
      <GallerySection />
      <MapSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
