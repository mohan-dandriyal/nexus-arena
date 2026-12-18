import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StatsBand from "@/components/sections/shared/StatsBand";
import { TeamsSection } from "@/components/sections/esports/EsportsSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("teams");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="teams"/>
    <StatsBand variant="esports" className="subsection"/><TeamsSection/><PlayGuide guide="teams"/>
  </div>;
}
