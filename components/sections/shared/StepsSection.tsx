import { StepsData } from "@/types/template.type";
import type { StepsVariant } from "@/types/template.type";
import SectionHeader from "@/components/ui/SectionHeader";
import Icon from "@/components/ui/Icon";

export default function StepsSection({ className = "subsection", variant = "booking" }: { className?: string; variant?: StepsVariant }) {
  const { kicker, title, stepLabel, items } = StepsData[variant];
  return <section className={className} aria-label={title}>
    <SectionHeader kicker={kicker} title={title}/>
    <ol className="steps-grid">{items.map(({ icon, title, copy }, i) => <li key={title} className="step-card">
      <span className="step-index">{stepLabel} {String(i + 1).padStart(2, "0")}</span>
      <span className="step-icon"><Icon name={icon} size={26}/></span>
      <h3>{title}</h3>
      <p>{copy}</p>
    </li>)}</ol>
  </section>;
}
