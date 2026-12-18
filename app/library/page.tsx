import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StatsBand from "@/components/sections/shared/StatsBand";
import { LibrarySection } from "@/components/sections/games/CatalogSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("library");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="library"/>
    <LibrarySection/><PlayGuide guide="library"/><StatsBand className="subsection"/>
  </div>;
}
