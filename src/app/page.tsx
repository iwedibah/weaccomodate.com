import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import HowItWorks from '@/components/home/HowItWorks';
import FeaturedUniversities from '@/components/home/FeaturedUniversities';
import FeaturedListings from '@/components/home/FeaturedListings';
import LandlordCTA from '@/components/home/LandlordCTA';
import Testimonials from '@/components/home/Testimonials';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <FeaturedUniversities />
        <FeaturedListings />
        <LandlordCTA />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
