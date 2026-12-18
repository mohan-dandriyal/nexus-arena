import PageBanner from "@/components/sections/shared/PageBanner";
import GallerySection from "@/components/sections/shared/GallerySection";
import StepsSection from "@/components/sections/shared/StepsSection";
import ContactSection from "@/components/sections/contact/ContactSection";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("contact");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="contact"/>
    <ContactSection/><StepsSection/><GallerySection className="subsection"/>
  </div>;
}
