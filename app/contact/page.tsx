import PageBanner from "@/components/sections/shared/PageBanner";
import ContactSection from "@/components/sections/contact/ContactSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("contact");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="contact"/>
    <ContactSection/>
  </div>;
}
