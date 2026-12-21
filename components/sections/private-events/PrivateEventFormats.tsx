import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.PrivateEventFormats;

const formats = content.formats;

export default function PrivateEventFormats() {
  return <section className="subsection">
    <SectionHeader title={content.title} description={content.description}/>
    <div className="three-grid">{formats.map(format => <article className="venue-group-card" key={format.title}>
      <div className="rental-image"><Image src={`/art/${format.art}.webp`} fill alt="" quality={92} sizes="(max-width: 690px) 92vw, 33vw"/></div>
      <div className="info-card"><h3>{format.title}</h3><p>{format.copy}</p><Link href={content.href} className="text-link">{content.book} <ArrowUpRight size={16}/></Link></div>
    </article>)}</div>
  </section>;
}
