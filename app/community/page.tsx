import PageBanner from "@/components/sections/shared/PageBanner";
import StatsBand from "@/components/sections/shared/StatsBand";
import PricingSection from "@/components/sections/shared/PricingSection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import { CommunitySection } from "@/components/sections/community/CommunitySection";
import { pageMetadata, getPage } from "@/types/template.type";

export const metadata = pageMetadata("community");

export default function Page() {
  const page = getPage("community");
  return <div className="shell inner-page">
    <PageBanner page="community"/>
    <CommunitySection/><PricingSection className="subsection" title={page.pricingTitle}/><StatsBand className="subsection"/><ServicesSection className="subsection"/>
  </div>;
}
