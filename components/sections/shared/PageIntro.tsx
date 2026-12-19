import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageIntro({ title, description, label, art = "club-floor", back }: { title: string; description: string; label: string; art?: string; back?: { href: string; label: string } }) {
  return <section className="club-banner">
    <Image className="club-cover" src={`/art/${art}.webp`} alt="" fill quality={92} preload sizes="(max-width: 700px) 940px, 100vw"/>
    <div className="shell club-banner-body">
      <nav className="club-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={14}/>{back ? <Link href={back.href}>{back.label}</Link> : <span>{label}</span>}</nav>
      {back && <span className="club-kicker">{label}</span>}
      <h1>{title}</h1><p>{description}</p>
    </div>
  </section>;
}
