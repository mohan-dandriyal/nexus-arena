import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PricingData } from "@/types/template.type";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PricingSection({ className = "shell cafe-section", title = PricingData.title }: { className?: string; title?: string }) {
  const { kicker, description, action, choosePrefix, bookHref, plans } = PricingData;
  return <section className={className} aria-label={title}>
    <SectionHeader kicker={kicker} title={title} description={description} href={action.href} action={action.label}/>
    <div className="pricing-grid">{plans.map(plan => <article key={plan.name} className={`price-card ${plan.featured ? "is-featured" : ""}`}>
      {plan.featured ? <span className="price-ribbon"><Sparkles size={13}/> {plan.tag}</span> : <span className="eyebrow">{plan.tag}</span>}
      <h3>{plan.name}</h3>
      <p className="price-copy">{plan.copy}</p>
      <div className="price-amount"><strong>{plan.price}</strong><span>{plan.period}</span></div>
      <ul>{plan.perks.map(perk => <li key={perk}><Check size={16}/>{perk}</li>)}</ul>
      <Link href={bookHref} className={`button ${plan.featured ? "button-primary" : "button-outline"}`}>{choosePrefix} {plan.name} <ArrowUpRight size={16}/></Link>
    </article>)}</div>
  </section>;
}
