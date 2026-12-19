import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function HeroSection() {
  return <section className="club-hero" aria-labelledby="home-title">
    <Image className="club-cover" src="/art/club-floor.webp" alt="" fill preload quality={92} sizes="(max-width: 720px) 1280px, 100vw"/>
    <div className="shell club-hero-body"><Reveal>
      <h1 id="home-title">Play starts here, <em>game on</em> together</h1>
      <p className="club-hero-text">Performance PCs, private console rooms and racing simulators. Whether it’s a casual night or a ranked grind, find the right setup for your next session.</p>
      <div className="club-hero-actions"><Link className="button button-primary" href="/join">Plan a session <ArrowUpRight size={18}/></Link><Link className="button button-glass" href="#play-zones">Explore play zones <ArrowDown size={17}/></Link></div>
    </Reveal></div>
  </section>;
}
