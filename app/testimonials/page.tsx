import PageBanner from "@/components/sections/shared/PageBanner";
import StatsBand from "@/components/sections/shared/StatsBand";
import GallerySection from "@/components/sections/shared/GallerySection";
import PlayerStoriesSection from "@/components/sections/testimonials/PlayerStoriesSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("testimonials");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="testimonials"/>
    <PlayerStoriesSection/><StatsBand className="subsection"/><GallerySection className="subsection"/>
  </div>;
}
