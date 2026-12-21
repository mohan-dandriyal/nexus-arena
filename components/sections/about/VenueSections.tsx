import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VenueData } from "@/types/template.type";
import Icon from "@/components/ui/Icon";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.VenueSections;

export default function VenueSections() {
  return <section className="club-venue-guide subsection" aria-labelledby="venue-zones-title">
    <header className="club-section-head"><div><p className="club-kicker">{content.kicker}</p><h2 id="venue-zones-title">{content.title}</h2></div></header>
    {VenueData.items.map(item=><article className="club-venue-row" id={item.anchor} key={item.anchor}>
      <div className="club-play-photo"><Image src={`/art/${item.art}.webp`} alt={item.alt} fill quality={92} sizes="(max-width: 720px) 94vw, 45vw"/></div>
      <div className="club-venue-copy"><h3>{item.title}</h3><p>{item.copy}</p>
        <ul>{item.points.map(point=><li key={point.text}><Icon name={point.icon} size={17}/>{point.text}</li>)}</ul>
        <Link className="button button-outline" href={item.action.href}>{item.action.label} <ArrowUpRight size={16}/></Link>
      </div>
    </article>)}
  </section>;
}
