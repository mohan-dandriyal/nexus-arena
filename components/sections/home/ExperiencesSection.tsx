import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gamepad2, Monitor, Timer } from "lucide-react";

const zones = [
  {id:"pc-play", title:"PC Gaming", art:"pc", icon:Monitor, detail:"Play solo or put your team side by side. Each station has a monitor, keyboard, mouse and headset.", href:"/about#pc-arena", action:"Explore PC gaming"},
  {id:"console-play", title:"Console Gaming", art:"console", icon:Gamepad2, detail:"A private room for couch co-op, local tournaments and games everyone can share.", href:"/about#console-suites", action:"Explore consoles"},
  {id:"racing-play", title:"Sim Racing", art:"sim", icon:Timer, detail:"Set your own pace on a wheel-and-pedal rig. Start with practice laps or run a group time trial.", href:"/gear", action:"Explore racing"},
];

export default function ExperiencesSection() {
  return <section className="club-play" id="play-zones"><div className="shell">
    <header className="club-section-head"><div><h2>Choose how you play.</h2></div><Link href="/about" className="club-text-link">About the venue <ArrowUpRight size={18}/></Link></header>
    <div className="club-play-grid">{zones.map(({id,title,art,icon:Icon,detail,href,action})=><article id={id} key={id} className="club-play-card">
      <div className="club-play-photo"><Image src={`/art/club-${art}.webp`} alt="" fill quality={92} sizes="(max-width: 720px) 94vw, 32vw"/><span><Icon size={23}/></span></div>
      <div className="club-play-copy"><h3>{title}</h3><p>{detail}</p><Link href={href} className="club-text-link">{action} <ArrowUpRight size={17}/></Link></div>
    </article>)}</div>
  </div></section>;
}
