import HeroSection from "@/components/sections/home/HeroSection";
import FeaturedGamesSection from "@/components/sections/home/FeaturedGamesSection";
import ExperiencesSection from "@/components/sections/home/ExperiencesSection";
import EventsSection from "@/components/sections/home/EventsSection";
import AboutSection from "@/components/sections/home/AboutSection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import WhyChoose from "@/components/sections/home/WhyChoose";
import Testimonials from "@/components/sections/home/Testimonials";
import FaqSection from "@/components/sections/faq/FaqSection";
import VisitSection from "@/components/sections/home/VisitSection";
import StatsBand from "@/components/sections/shared/StatsBand";
import PricingSection from "@/components/sections/shared/PricingSection";
import GallerySection from "@/components/sections/shared/GallerySection";

export default function Home() {
  return <>
    <HeroSection />
    <StatsBand className="shell cafe-section" />
    <AboutSection />
    <FeaturedGamesSection />
    <ExperiencesSection />
    <ServicesSection />
    <WhyChoose />
    <EventsSection />
    <PricingSection />
    <GallerySection />
    <Testimonials />
    <FaqSection preview />
    <VisitSection />
  </>;
}
