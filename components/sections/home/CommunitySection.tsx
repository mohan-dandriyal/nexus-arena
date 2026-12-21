import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import CountUp from "@/components/ui/CountUp";

const perks = ["Weekly tournaments", "Member rankings", "Community game nights", "Stream & share"];

const stats = [
  {value: 12, suffix: "K", label: "Active members"},
  {value: 600, suffix: "", label: "Tournaments hosted"},
  {value: 15, suffix: "K", label: "Matches played"},
  {value: 80, suffix: "", label: "Gaming stations"},
];

export default function CommunitySection() {
  return <section className="nx-community" aria-labelledby="community-title">
    <Image className="nx-community-bg" src="/art/arena-hero.webp" alt="" fill quality={92} sizes="100vw"/>
    <div className="shell">
    <div className="nx-community-layout">
      <div className="nx-community-photo" data-reveal>
        <Image src="/art/contact-floor.webp" alt="Players gaming side by side at an esports event" fill quality={92} sizes="(max-width: 860px) 92vw, 40vw"/>
      </div>
      <div className="nx-community-copy" data-reveal>
        <h2 id="community-title">About our gaming community</h2>
        <p>Built for gamers, by gamers. We bring players of every skill level together to compete, team up and level up — whether you drop in for an hour or grind every weekend.</p>
        <ul>{perks.map(perk => <li key={perk}><Check size={18}/>{perk}</li>)}</ul>
        <Link href="/community" className="button button-glass">Join the community</Link>
      </div>
    </div>
    <dl className="nx-stats">{stats.map(({value, suffix, label}) => <div key={label} data-reveal>
      <dt>{label}</dt>
      <dd><CountUp to={value}/><span>{suffix}+</span></dd>
    </div>)}</dl>
  </div></section>;
}
