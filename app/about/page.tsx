import PageBanner from "@/components/sections/shared/PageBanner";
import StatsBand from "@/components/sections/shared/StatsBand";
import GallerySection from "@/components/sections/shared/GallerySection";
import WhyChoose from "@/components/sections/home/WhyChoose";
import ServicesSection from "@/components/sections/home/ServicesSection";
import VenueSections from "@/components/sections/about/VenueSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("about");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="about"/>
    <StatsBand className="subsection"/><VenueSections/><WhyChoose className="subsection"/><ServicesSection className="subsection"/><GallerySection className="subsection"/>
  </div>;
}
