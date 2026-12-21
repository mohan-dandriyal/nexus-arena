import PageBanner from "@/components/sections/shared/PageBanner";
import { AboutIntro, AboutStats, AboutTeam, AboutWhoWeAre } from "@/components/sections/about/AboutSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return <div className="shell inner-page about-page">
    <PageBanner page="about"/>
    <AboutIntro/>
    <AboutStats/>
    <AboutWhoWeAre/>
    <AboutTeam/>
    {/* <VenueSections/> */}
    {/* <CafeMenu/> */}
  </div>;
}
