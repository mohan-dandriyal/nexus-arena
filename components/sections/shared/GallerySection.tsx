import Image from "next/image";
import { Expand } from "lucide-react";
import { GalleryData } from "@/types/template.type";
import SectionHeader from "@/components/ui/SectionHeader";

export default function GallerySection({ className = "shell cafe-section", limit = 6 }: { className?: string; limit?: number }) {
  const { kicker, title, description, action, items } = GalleryData;
  return <section className={className} aria-label={title}>
    <SectionHeader kicker={kicker} title={title} description={description} href={action.href} action={action.label}/>
    <div className="gallery-grid">{items.slice(0, limit).map(shot => <figure key={shot.art} className="gallery-item">
      <Image src={`/art/${shot.art}.webp`} alt={shot.title} fill quality={92} sizes="(max-width: 690px) 92vw, (max-width: 1100px) 46vw, 480px"/>
      <figcaption><span className="eyebrow">{shot.tag}</span><strong>{shot.title}</strong></figcaption>
      <span className="gallery-zoom" aria-hidden="true"><Expand size={17}/></span>
    </figure>)}</div>
  </section>;
}
