import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VenueData } from "@/types/template.type";
import EditorialSection from "@/components/sections/shared/EditorialSection";
import Icon from "@/components/ui/Icon";

export default function VenueSections() {
  return <>
    {VenueData.items.map(item => <EditorialSection key={item.anchor} className="subsection" reverse={item.reverse} art={item.art} alt={item.alt} kicker={item.kicker} title={item.title}>
      <div id={item.anchor} className="section-anchor"><p>{item.copy}</p></div>
      {item.points.length > 0 && <ul className="detail-list">{item.points.map(point => <li key={point.text}><Icon name={point.icon} size={17}/> {point.text}</li>)}</ul>}
      <Link className={`button ${item.action.style === "primary" ? "button-primary" : "button-outline"}`} href={item.action.href}>{item.action.label} <ArrowUpRight size={16}/></Link>
    </EditorialSection>)}
  </>;
}
