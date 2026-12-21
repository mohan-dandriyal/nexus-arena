import Image from "next/image";
import { Coffee, MonitorSmartphone } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.AboutSections;

const icons: Record<string, typeof Coffee> = { MonitorSmartphone, Coffee };
const features = content.features.map(item => ({ ...item, icon: icons[item.icon] ?? Coffee }));

export function AboutIntro() {
  return <section className="ab-intro" aria-labelledby="about-intro-title">
    <div className="ab-intro-copy">
      <div>
        <h2 id="about-intro-title">{content.introTitle}</h2>
        <p>{content.introText}</p>
      </div>
      <ul className="ab-features">{features.map(({ icon: Icon, title, text }) => <li key={title}>
        <Icon size={36} strokeWidth={1.5}/>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>)}</ul>
    </div>
    <div className="ab-intro-photo"><Image src={content.introImage} alt={content.introAlt} fill quality={92} sizes="(max-width: 860px) 94vw, 38vw"/></div>
  </section>;
}

const stats = content.stats;

export function AboutStats() {
  return <dl className="nx-stats ab-stats">{stats.map(({ value, suffix, label }) => <div key={label}>
    <dt>{label}</dt>
    <dd><CountUp to={value}/>{suffix && <span>{suffix}</span>}<span>+</span></dd>
  </div>)}</dl>;
}

const pillars = content.pillars;

export function AboutWhoWeAre() {
  return <section className="ab-who" aria-labelledby="about-who-title">
    <Image className="ab-who-bg" src={content.background} alt="" fill quality={92} sizes="100vw"/>
    <div className="ab-who-inner">
      <div className="ab-who-photo"><Image src={content.whoImage} alt={content.whoAlt} fill quality={92} sizes="(max-width: 860px) 94vw, 45vw"/></div>
      <div className="ab-who-copy">
        <h2 id="about-who-title">{content.whoTitle}</h2>
        <p>{content.whoText}</p>
        <dl>{pillars.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </div>
  </section>;
}

const team = content.team;

export function AboutTeam() {
  return <section className="ab-team" aria-labelledby="about-team-title">
    <h2 id="about-team-title">{content.teamTitle}</h2>
    <ul>{team.map(({ name, role, photo }) => <li key={name}>
      <div className="ab-team-photo"><Image src={`/art/players/${photo}.webp`} alt={name} fill quality={92} sizes="(max-width: 640px) 46vw, (max-width: 1050px) 30vw, 300px"/></div>
      <h3>{name}</h3>
      <p>{role}</p>
    </li>)}</ul>
  </section>;
}
