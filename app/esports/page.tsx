import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StatsBand from "@/components/sections/shared/StatsBand";
import { EsportsHub, LeaderboardSection } from "@/components/sections/esports/EsportsSections";
import { pageMetadata, EventsData } from "@/types/template.type";

export const metadata = pageMetadata("esports");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="esports"/>
    <StatsBand variant="esports" className="subsection"/><EsportsHub/><h2 className="inner-heading mt-16">{EventsData.labels.standingsTitle}</h2><LeaderboardSection/><PlayGuide guide="tournaments"/>
  </div>;
}
