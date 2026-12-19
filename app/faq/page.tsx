import PageBanner from "@/components/sections/shared/PageBanner";
import FaqSection from "@/components/sections/faq/FaqSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("faq");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="faq"/>
    <FaqSection/>
  </div>;
}
