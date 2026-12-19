import Image from "next/image";
import type { ReactNode } from "react";

/** `art` is an image name under /public/art, e.g. "club-pc". */
const artNames: Record<string,string> = { events: "event", venue: "floor", stations: "pc", gear: "pc", lounge: "console", sim: "sim" };

export default function EditorialSection({ className = "", art, alt, kicker, title, reverse = false, children }: { className?: string; art: string; alt: string; kicker: string; title: string; reverse?: boolean; children: ReactNode }) {
  const image = art.startsWith("club-") ? art : "club-" + (artNames[art] ?? art);
  return <section className={`editorial-section ${reverse ? "editorial-reverse" : ""} ${className}`}>
    <div className="editorial-photo"><Image src={`/art/${image}.webp`} alt={alt} fill quality={92} sizes="(max-width: 690px) max(570px, 94vw), 850px" /></div>
    <div className="editorial-copy"><div className="eyebrow eyebrow-line">{kicker}</div><h2>{title}</h2>{children}</div>
  </section>;
}
