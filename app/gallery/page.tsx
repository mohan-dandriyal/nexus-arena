import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/sections/shared/PageBanner";
import GalleryBrowser from "@/components/sections/gallery/GalleryBrowser";
import { pageMetadata } from "@/types/template.type";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.galleryPage;

export const metadata = pageMetadata("gallery");

export default function GalleryPage() {
  return <div className="shell inner-page">
    <PageBanner page="gallery"/>
    <GalleryBrowser/>
    <div className="subsection flex flex-wrap gap-3"><Link href={content.bookHref} className="button button-primary">{content.book} <ArrowUpRight size={16}/></Link><Link href={content.partyHref} className="button button-outline">{content.party}</Link></div>
  </div>;
}
