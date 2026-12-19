import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/sections/shared/PageBanner";
import GalleryBrowser from "@/components/sections/gallery/GalleryBrowser";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("gallery");

export default function GalleryPage() {
  return <div className="shell inner-page">
    <PageBanner page="gallery"/>
    <GalleryBrowser/>
    <div className="subsection flex flex-wrap gap-3"><Link href="/join" className="button button-primary">Book a station <ArrowUpRight size={16}/></Link><Link href="/private-events" className="button button-outline">Party packages</Link></div>
  </div>;
}
