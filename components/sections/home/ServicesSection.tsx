import { ServicesData } from "@/types/template.type";
import SectionHeader from "@/components/ui/SectionHeader";
import Icon from "@/components/ui/Icon";

export default function ServicesSection({ className = "shell cafe-section" }: { className?: string }) {
  const { kicker, title, description, items } = ServicesData;
  return <section className={className} aria-label={title}>
    <SectionHeader kicker={kicker} title={title} description={description}/>
    <div className="services-grid">{items.map(({ icon, title, copy }, i) => <article key={title} className="service-card">
      <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
      <span className="service-icon"><Icon name={icon} size={26}/></span>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>)}</div>
  </section>;
}
