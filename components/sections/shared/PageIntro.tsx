import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function PageIntro({ title, description, label, art = "cafe-venue", back }: { title: string; description: string; label: string; art?: string; back?: { href: string; label: string } }) {
  return <section className="page-intro with-art">
    <Image src={`/art/${art}.webp`} alt="" fill quality={92} preload sizes="(max-width: 720px) 900px, (max-width: 1400px) 95vw, 1340px"/>
    <Reveal>
      {back && <Link href={back.href} className="back-link"><ArrowLeft size={15}/>{back.label}</Link>}
      <span className="eyebrow eyebrow-line">{label}</span>
      <h1>{title}</h1><p>{description}</p>
    </Reveal>
  </section>;
}
