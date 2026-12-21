import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StepsSection from "@/components/sections/shared/StepsSection";
import { EventList } from "@/components/sections/esports/EsportsSections";
import { EventsData, pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("tournaments");

export default function TournamentsPage() {
  return <div className="shell inner-page">
    <PageBanner page="tournaments"/>
    <div id="calendar" className="subsection"><h2 className="inner-heading">{EventsData.labels.calendarTitle}</h2><EventList/></div>
    <StepsSection variant="eventDay"/>
    <PlayGuide guide="tournaments"/>
  </div>;
}
