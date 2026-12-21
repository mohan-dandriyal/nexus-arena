import PageBanner from "@/components/sections/shared/PageBanner";
import { EsportsHub, LeaderboardSection } from "@/components/sections/esports/EsportsSections";
import { EventsData, pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("esports");

export default function EsportsPage() {
  return <div className="shell inner-page">
    <PageBanner page="esports" />
    <EsportsHub />
    <div id="standings" className="subsection">
      <h2 className="inner-heading">
        {EventsData.labels.standingsTitle}</h2>
      <LeaderboardSection />
      </div>
  </div>;
}
