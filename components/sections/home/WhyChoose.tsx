import Image from "next/image";
import { WhyChooseData } from "@/types/template.type";
import Icon from "@/components/ui/Icon";

export default function WhyChoose({ className = "shell cafe-section" }: { className?: string }) {
  const { kicker, title, accent, image, tag, items } = WhyChooseData;
  return <section className={`why-section ${className}`} aria-labelledby="why-title">
    <div className="why-visual" data-reveal>
      <Image src={`/art/${image.art}.webp`} alt={image.alt} fill quality={92} sizes="(max-width: 900px) 92vw, 620px"/>
      <div className="why-visual-tag"><span className="live-dot"/> {tag.label} <b>{tag.value}</b></div>
    </div>
    <div className="why-copy">
      <span className="eyebrow eyebrow-line">{kicker}</span>
      <h2 id="why-title">{title} <em>{accent}</em></h2>
      <div className="why-grid">{items.map(({ icon, title, copy }) => <div key={title} className="why-item">
        <span className="why-icon"><Icon name={icon} size={22}/></span>
        <div><h3>{title}</h3><p>{copy}</p></div>
      </div>)}</div>
    </div>
  </section>;
}
