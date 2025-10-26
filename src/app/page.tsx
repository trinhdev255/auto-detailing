import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import AboutSection from "./components/AboutSection";
import BookingSection from "./components/BookingSection";
import FooterSection from "./components/FooterSection";

export default function Home() {
  return (
    <div className="h-screen md:h-auto overflow-y-scroll md:overflow-visible snap-y md:snap-none snap-mandatory">
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <AboutSection />
      <BookingSection />
      <FooterSection />
    </div>
  );
}
