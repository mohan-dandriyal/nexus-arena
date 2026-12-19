import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bolt, Cpu, Eye, Headphones, Layers, MonitorPlay, Mouse, Radio, Rocket, ShieldCheck, Wifi } from "lucide-react";
import { FooterData } from "@/types/template.type";

/* ---------- Live streaming ---------- */
const streams = [
  {title: "Legends rise inside the neon arena", host: "SpeedMaster99", game: "Iron Front", art: "club-pc", viewers: "32.5K", time: "02:15:42"},
  {title: "Night raid from the pro zone", host: "NinjaStreamer", game: "Riftbound", art: "rift", viewers: "10.2K"},
  {title: "Clash nights with friends and rivals", host: "BuilderPro", game: "Velocity Zero", art: "velocity", viewers: "9.1K"},
  {title: "Sim racing hot laps, live", host: "ApexLine", game: "Velocity Zero", art: "club-sim", viewers: "6.4K"},
];

export function LiveStreamSection() {
  const [main, ...side] = streams;
  return <section className="nx-section nx-live" aria-labelledby="live-title"><div className="shell">
    <header className="nx-head"><h2 id="live-title">Live streaming</h2><Link href="/watch" className="club-text-link">View all <ArrowUpRight size={18}/></Link></header>
    <div className="nx-live-grid">
      <Link href="/watch" className="nx-live-main">
        <Image src={`/art/${main.art}.webp`} alt="" fill quality={92} sizes="(max-width: 860px) 94vw, 62vw"/>
        <span className="nx-live-badge"><Radio size={14}/> Live</span>
        <span className="nx-live-time">{main.time}</span>
        <div className="nx-live-copy">
          <h3>{main.title}</h3>
          <p>{main.host} · {main.game} · <Eye size={15}/> {main.viewers}</p>
          <span className="button button-primary">Watch now <MonitorPlay size={17}/></span>
        </div>
      </Link>
      <div className="nx-live-list">{side.map(s => <Link key={s.title} href="/watch" className="nx-live-item">
        <span className="nx-live-thumb"><Image src={`/art/${s.art}.webp`} alt="" fill quality={92} sizes="200px"/><span className="nx-live-badge"><Radio size={12}/> Live</span></span>
        <span><strong>{s.title}</strong><small>{s.host} · {s.game}</small><small className="nx-live-viewers"><Eye size={14}/> {s.viewers} watching</small></span>
      </Link>)}</div>
    </div>
  </div></section>;
}

/* ---------- Sponsors (fictional partner brands) ---------- */
const sponsors = [
  {name: "VoltCore", icon: Bolt}, {name: "Hyperlink", icon: Wifi}, {name: "Nova Rigs", icon: Cpu}, {name: "Echo Audio", icon: Headphones},
  {name: "Swiftclick", icon: Mouse}, {name: "Stackframe", icon: Layers}, {name: "Launchpad", icon: Rocket}, {name: "Guardline", icon: ShieldCheck},
];

export function SponsorsSection() {
  return <section className="nx-section nx-sponsors" aria-labelledby="sponsors-title"><div className="shell">
    <h2 id="sponsors-title">Our partners</h2>
    <ul className="nx-sponsor-grid">{sponsors.map(({name, icon: Icon}) => <li key={name}><Icon size={24}/>{name}</li>)}</ul>
  </div></section>;
}

/* ---------- Scrolling game ticker ---------- */
export function TickerSection() {
  const words = FooterData.ticker;
  return <section className="nx-cta" aria-hidden="true">
    <div className="nx-ticker"><div className="nx-ticker-track">
      {[0, 1].map(n => <span key={n}>{words.map(w => <b key={w}>{w}<i/></b>)}</span>)}
    </div></div>
  </section>;
}
