import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import WishesSection from "@/components/WishesSection";
import EventsSection from "@/components/EventsSection";
import MusicSection from "@/components/MusicSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <div id="about"><AboutSection /></div>
      <div id="gallery"><GallerySection /></div>
      <div id="wishes"><WishesSection /></div>
      <div id="events"><EventsSection /></div>
      <div id="music"><MusicSection /></div>
      <FooterSection />
    </div>
  );
};

export default Index;
