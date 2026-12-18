import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeExperiencesData } from "@/types/template.type";
import SectionHeader from "@/components/ui/SectionHeader";
import Icon from "@/components/ui/Icon";

export default function ExperiencesSection() {
  const { kicker, title, action, items } = HomeExperiencesData;
  return <section id="play-zones" className="shell cafe-section">
    <SectionHeader kicker={kicker} title={title} href={action.href} action={action.label}/>
    <div className="experience-grid">{items.map(({ title, art, copy, href, icon }) => <Link className="experience-card" href={href} key={title}>
      <Image src={`/art/${art}.webp`} alt="" fill quality={92} sizes="(max-width: 690px) max(600px, 94vw), (max-width: 1050px) 550px, 740px"/>
      <span className="experience-content"><Icon name={icon} size={21}/><span className="experience-title">{title}</span><span className="experience-copy">{copy}</span></span>
      <span className="experience-arrow"><ArrowUpRight size={19}/></span>
    </Link>)}</div>
  </section>;
}
