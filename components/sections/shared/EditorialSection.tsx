import Image from "next/image";
import type { ReactNode } from "react";

/** `art` is an image name under /public/art, e.g. "club-pc". */
export default function EditorialSection({ className = "", art, alt, kicker, title, reverse = false, children }: { className?: string; art: string; alt: string; kicker: string; title: string; reverse?: boolean; children: ReactNode }) {
  return <section className={`editorial-section ${reverse ? "editorial-reverse" : ""} ${className}`}>
    <div className="editorial-photo"><Image src={`/art/${art}.webp`} alt={alt} fill quality={92} sizes="(max-width: 690px) max(570px, 94vw), 850px" /></div>
    <div className="editorial-copy">{kicker && <div className="eyebrow eyebrow-line">{kicker}</div>}<h2>{title}</h2>{children}</div>
  </section>;
}
