import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StatsBand from "@/components/sections/shared/StatsBand";
import { EventList } from "@/components/sections/esports/EsportsSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("tournaments");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="tournaments"/>
    <StatsBand variant="esports" className="subsection"/><EventList/><PlayGuide guide="tournaments"/>
  </div>;
}
