import PageBanner from "@/components/sections/shared/PageBanner";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import GallerySection from "@/components/sections/shared/GallerySection";
import { NewsGrid } from "@/components/sections/news/NewsSections";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("news");

export default function Page() {
  return <div className="shell inner-page">
    <PageBanner page="news"/>
    <NewsGrid/><PlayGuide guide="news"/><GallerySection className="subsection"/>
  </div>;
}
