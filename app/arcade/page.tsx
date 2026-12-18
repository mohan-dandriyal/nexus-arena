import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StepsSection from "@/components/sections/shared/StepsSection";
import ArcadeSection from "@/components/sections/arcade/ArcadeSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("arcade");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="arcade"/>
    <ArcadeSection/><PlayGuide guide="arcade"/><StepsSection/>
  </div>;
}
