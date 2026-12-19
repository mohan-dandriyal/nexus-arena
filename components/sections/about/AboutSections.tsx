import Image from "next/image";
import { Coffee, MonitorSmartphone } from "lucide-react";
import CountUp from "@/components/ui/CountUp";

const features = [
  { icon: MonitorSmartphone, title: "PC, console and racing", text: "Performance PCs, private console lounges and sim rigs under one roof." },
  { icon: Coffee, title: "Food to your seat", text: "Order coffee, snacks and hot food from the bar without pausing the game." },
];

export function AboutIntro() {
  return <section className="ab-intro" aria-labelledby="about-intro-title">
    <div className="ab-intro-copy">
      <div>
        <h2 id="about-intro-title">About our gaming cafe</h2>
        <p>A cafe built for gamers, by gamers. We made a place where players of every skill level can drop in, team up, compete and enjoy great food, from a quick solo hour to a full squad night.</p>
      </div>
      <ul className="ab-features">{features.map(({ icon: Icon, title, text }) => <li key={title}>
        <Icon size={36} strokeWidth={1.5}/>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>)}</ul>
    </div>
    <div className="ab-intro-photo"><Image src="/art/club-pc.webp" alt="Players at the performance PC row" fill quality={92} sizes="(max-width: 860px) 94vw, 38vw"/></div>
  </section>;
}

const stats = [
  { value: 12, suffix: "K", label: "Happy players" },
  { value: 600, suffix: "", label: "Tournaments hosted" },
  { value: 15, suffix: "K", label: "Matches played" },
  { value: 80, suffix: "", label: "Gaming stations" },
];

export function AboutStats() {
  return <dl className="nx-stats ab-stats">{stats.map(({ value, suffix, label }) => <div key={label}>
    <dt>{label}</dt>
    <dd><CountUp to={value}/>{suffix && <span>{suffix}</span>}<span>+</span></dd>
  </div>)}</dl>;
}

const pillars = [
  { title: "Our mission", text: "To give every player a comfortable, friendly place to play the games they love, with gear that never holds them back." },
  { title: "Our values", text: "Fair play, a welcoming crew and clean, well-kept stations. Everyone is a regular here, from first-timers to league teams." },
  { title: "We are dedicated to", text: "Keeping our hardware up to date, running weekly events and serving food and drinks that keep the session going." },
];

export function AboutWhoWeAre() {
  return <section className="ab-who" aria-labelledby="about-who-title">
    <Image className="ab-who-bg" src="/art/cafe-venue.webp" alt="" fill quality={92} sizes="100vw"/>
    <div className="ab-who-inner">
      <div className="ab-who-photo"><Image src="/art/cafe-stations.webp" alt="A gaming station with a curved monitor and headset" fill quality={92} sizes="(max-width: 860px) 94vw, 45vw"/></div>
      <div className="ab-who-copy">
        <h2 id="about-who-title">Who we are</h2>
        <p>A neighbourhood gaming cafe for every kind of player. Whether you’re a casual gamer or chasing ranked, we have the latest games, high-end stations and a crowd where you belong.</p>
        <dl>{pillars.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </div>
  </section>;
}

const team = [
  { name: "Jun Park", role: "Cafe Manager", photo: "apex-jun" },
  { name: "Marcus Reed", role: "Head of Events & Tournaments", photo: "combo-pilot" },
  { name: "Priya Nair", role: "Esports Coach", photo: "pixel-rook" },
  { name: "Sofia Alvarez", role: "Community & Parties Lead", photo: "violet-hex" },
];

export function AboutTeam() {
  return <section className="ab-team" aria-labelledby="about-team-title">
    <h2 id="about-team-title">Meet our team</h2>
    <ul>{team.map(({ name, role, photo }) => <li key={name}>
      <div className="ab-team-photo"><Image src={`/art/players/${photo}.webp`} alt={name} fill quality={92} sizes="(max-width: 640px) 46vw, (max-width: 1050px) 30vw, 300px"/></div>
      <h3>{name}</h3>
      <p>{role}</p>
    </li>)}</ul>
  </section>;
}
