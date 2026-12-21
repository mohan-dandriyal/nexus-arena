import PageBanner from "@/components/sections/shared/PageBanner";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CatalogSection from "@/components/sections/games/CatalogSection";
import PlayGuide from "@/components/sections/shared/PlayGuide";
import { pageMetadata } from "@/types/template.type";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.gamesPage;

export const metadata = pageMetadata("games");

export default function GamesPage() {
  return <div className="shell inner-page">
    <PageBanner page="games"/>
    <div id="catalog"><CatalogSection/></div>
    <PlayGuide guide="games"/>
    <div className="subsection flex flex-wrap gap-3"><Link href={content.bookHref} className="button button-primary">{content.book} <ArrowUpRight size={16}/></Link><Link href={content.gearHref} className="button button-outline">{content.gear}</Link></div>
  </div>;
}
