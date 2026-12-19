import PageBanner from "@/components/sections/shared/PageBanner";
import PlayerStoriesSection from "@/components/sections/testimonials/PlayerStoriesSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("testimonials");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="testimonials"/>
    <PlayerStoriesSection/>
  </div>;
}
