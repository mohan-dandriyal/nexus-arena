import HeroSection from "@/components/sections/home/HeroSection";
import CommunitySection from "@/components/sections/home/CommunitySection";
import ExperiencesSection from "@/components/sections/home/ExperiencesSection";
import EventsSection from "@/components/sections/home/EventsSection";
import FeaturedGamesSection from "@/components/sections/home/FeaturedGamesSection";
import BlogPreview from "@/components/sections/home/BlogPreview";
import Testimonials from "@/components/sections/home/Testimonials";
import { LiveStreamSection, SponsorsSection, TickerSection } from "@/components/sections/home/ArenaSections";

export default function Home() {
  return <div className="home-page">
    <HeroSection />
    <ExperiencesSection />
    <CommunitySection />
    <EventsSection />
    <LiveStreamSection />
    <FeaturedGamesSection />
    <Testimonials />
    <SponsorsSection />
    <BlogPreview />
    <TickerSection />
  </div>;
}
