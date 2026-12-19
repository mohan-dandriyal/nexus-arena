import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/sections/shared/PageBanner";
import JoinSection from "@/components/sections/join/JoinSection";
import ReservationSection from "@/components/sections/join/ReservationSection";
import StepsSection from "@/components/sections/shared/StepsSection";
import PricingSection from "@/components/sections/shared/PricingSection";
import FaqSection from "@/components/sections/faq/FaqSection";
import Icon from "@/components/ui/Icon";
import { getPage, JoinData, pageMetadata } from "@/types/template.type";

export const metadata = pageMetadata("join");

export default function Page() {
  const page = getPage("join");
  const { highlights, highlightAction, perksLabel, perks } = JoinData;
  return <div className="shell inner-page join-page">
    <PageBanner page="join"/>
    <div className="join-highlights" data-reveal>
      {highlights.map(item => <span key={item.label}><b>{item.value}</b> {item.label}</span>)}
      <Link href={highlightAction.href} className="button button-primary">{highlightAction.label} <ArrowUpRight size={16}/></Link>
    </div>
    <StepsSection/>
    <div id="reservation"><ReservationSection/></div>
    <JoinSection/>
    <section className="subsection" aria-label={perksLabel}>
      <div className="perk-grid">{perks.map(({ icon, title, copy }) => <div key={title} className="info-card perk-card"><Icon name={icon} size={26}/><h3>{title}</h3><p>{copy}</p></div>)}</div>
    </section>
    <PricingSection className="subsection" title={page.pricingTitle}/>
    <FaqSection/>
  </div>;
}
