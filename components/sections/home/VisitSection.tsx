import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { ContactInfo, VisitData } from "@/types/template.type";

export default function VisitSection() {
  const { kicker, title, description, primary, secondary, hoursTitle } = VisitData;
  return <section className="cafe-visit">
    <div className="shell cafe-visit-inner">
      <div>
        <div className="eyebrow"><CalendarDays size={16}/> {kicker}</div>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="flex flex-wrap gap-3 mt-6"><Link href={primary.href} className="button button-primary">{primary.label} <ArrowUpRight size={16}/></Link><Link href={secondary.href} className="button button-outline">{secondary.label}</Link></div>
      </div>
      <div className="visit-card">
        <h3><Clock3 size={18}/> {hoursTitle}</h3>
        <dl>{ContactInfo.hours.map(row => <div key={row.days}><dt>{row.days}</dt><dd>{row.time}</dd></div>)}</dl>
        <p className="visit-address"><MapPin size={16}/> {ContactInfo.address}</p>
      </div>
    </div>
  </section>;
}
