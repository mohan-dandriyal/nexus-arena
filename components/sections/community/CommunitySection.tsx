import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CommunityData } from "@/types/template.type";
import EditorialSection from "../shared/EditorialSection";
import EditorialActions from "../shared/EditorialActions";
import Icon from "@/components/ui/Icon";

export function CommunitySection() {
  const { title, planAction, plans, editorial } = CommunityData;
  return <>
    <section className="subsection" aria-labelledby="membership-options">
      <h2 id="membership-options" className="inner-heading">{title}</h2>
      <div className="three-grid">{plans.map(({ title, label, copy, icon }) => <div key={title} className="info-card plan-card"><Icon name={icon} size={27}/><span className="eyebrow">{label}</span><h3>{title}</h3><p>{copy}</p><Link className="text-link" href={planAction.href}>{planAction.label} <ArrowUpRight size={16}/></Link></div>)}</div>
    </section>
    <EditorialSection className="subsection" art={editorial.art} alt={editorial.alt} kicker={editorial.kicker} title={editorial.title}>
      <p>{editorial.copy}</p>
      <EditorialActions actions={editorial.actions}/>
    </EditorialSection>
  </>;
}
