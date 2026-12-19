import PageBanner from "@/components/sections/shared/PageBanner";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CatalogSection from "@/components/sections/games/CatalogSection";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import { pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("games");

export default function GamesPage() {
  return <div className="shell inner-page">
    <PageBanner page="games"/>
    <div id="catalog"><CatalogSection/></div>
    <PlayGuide guide="games"/>
    <div className="subsection flex flex-wrap gap-3"><Link href="/join" className="button button-primary">Book a station <ArrowUpRight size={16}/></Link><Link href="/gear" className="button button-outline">See our setup</Link></div>
  </div>;
}
