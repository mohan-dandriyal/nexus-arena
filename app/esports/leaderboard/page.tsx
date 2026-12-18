import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StatsBand from "@/components/sections/shared/StatsBand";
import { LeaderboardSection } from "@/components/sections/esports/EsportsSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("leaderboard");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="leaderboard"/>
    <StatsBand variant="esports" className="subsection"/><LeaderboardSection/><PlayGuide guide="leaderboard"/>
  </div>;
}
