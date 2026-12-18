import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GearData } from "@/types/template.type";
import EditorialSection from "@/components/sections/shared/EditorialSection";
import Icon from "@/components/ui/Icon";

export default function GearSections() {
  const { ariaLabel, setups, specs, editorials } = GearData;
  return <>
    <section className="subsection three-grid" aria-label={ariaLabel}>
      {setups.map(({ title, icon, copy }) => <article key={title} className="info-card"><Icon name={icon} size={25}/><h2>{title}</h2><p>{copy}</p></article>)}
    </section>
    <section className="subsection" aria-labelledby="spec-title">
      <span className="eyebrow eyebrow-line">{specs.kicker}</span>
      <h2 id="spec-title" className="inner-heading">{specs.title}</h2>
      <div className="spec-grid">{specs.items.map(({ label, value, note }) => <div key={label} className="info-card spec-card"><span className="eyebrow">{label}</span><strong>{value}</strong><p>{note}</p></div>)}</div>
    </section>
    {editorials.map(item => <EditorialSection key={item.title} className="subsection" reverse={item.reverse} art={item.art} alt={item.alt} kicker={item.kicker} title={item.title}>
      <p>{item.copy}</p>
      <Link href={item.action.href} className={`button ${item.action.style === "primary" ? "button-primary" : "button-outline"}`}>{item.action.label} <ArrowUpRight size={16}/></Link>
    </EditorialSection>)}
  </>;
}
