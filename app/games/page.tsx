import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StatsBand from "@/components/sections/shared/StatsBand";
import StepsSection from "@/components/sections/shared/StepsSection";
import CatalogSection from "@/components/sections/games/CatalogSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("games");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="games"/>
    <CatalogSection/><StatsBand className="subsection"/><StepsSection/><PlayGuide guide="games"/>
  </div>;
}
