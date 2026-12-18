import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { HomeAboutData } from "@/types/template.type";

export default function AboutSection({ className = "shell cafe-section" }: { className?: string }) {
  const { kicker, title, accent, description, points, mainImage, smallImage, badge, primary, secondary } = HomeAboutData;
  return <section className={`about-split ${className}`} aria-labelledby="about-title">
    <div className="about-media">
      <div className="about-photo about-photo-main"><Image src={`/art/${mainImage.art}.webp`} alt={mainImage.alt} fill quality={92} sizes="(max-width: 900px) 92vw, 640px"/></div>
      <div className="about-photo about-photo-small"><Image src={`/art/${smallImage.art}.webp`} alt={smallImage.alt} fill quality={92} sizes="(max-width: 900px) 50vw, 320px"/></div>
      <div className="about-badge"><strong>{badge.value}</strong><span>{badge.label}</span></div>
    </div>
    <div className="about-copy">
      <span className="eyebrow eyebrow-line">{kicker}</span>
      <h2 id="about-title">{title} <em>{accent}</em></h2>
      <p>{description}</p>
      <ul className="about-points">{points.map(point => <li key={point}><CheckCircle2 size={19}/>{point}</li>)}</ul>
      <div className="flex flex-wrap gap-3">
        <Link href={primary.href} className="button button-primary">{primary.label} <ArrowUpRight size={16}/></Link>
        <Link href={secondary.href} className="button button-outline">{secondary.label}</Link>
      </div>
    </div>
  </section>;
}
