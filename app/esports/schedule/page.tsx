import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import StepsSection from "@/components/sections/shared/StepsSection";
import { ScheduleSection } from "@/components/sections/esports/EsportsSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("schedule");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="schedule"/>
    <ScheduleSection/><PlayGuide guide="schedule"/><StepsSection variant="eventDay"/>
  </div>;
}
