import PageBanner from "@/components/sections/shared/PageBanner";
import StatsBand from "@/components/sections/shared/StatsBand";
import StepsSection from "@/components/sections/shared/StepsSection";
import GearSections from "@/components/sections/gear/GearSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("gear");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="gear"/>
    <GearSections/><StatsBand className="subsection"/><StepsSection/>
  </div>;
}
