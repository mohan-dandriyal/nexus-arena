import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, Swords } from "lucide-react";

type Team = { name: string; photo: string; color: string };
type Match = { id: string; status: "past" | "upcoming"; home: Team; away: Team; score?: [number, number]; date: string; time: string };

const team = (name: string, photo: string, color: string): Team => ({ name, photo, color });
const ghost = team("Ghost Protocol", "ghost-protocol", "#b6a1ff");
const night = team("Night Shift", "night-shift", "#4fd1ff");
const blaze = team("Blaze Hunters", "blaze-hunters", "#ff7a45");
const volt = team("Volt Raiders", "volt-raiders", "#ffd23f");
const iron = team("Iron Wall", "iron-wall", "#3ee0a1");
const strike = team("Strike Unit", "strike-unit", "#ff4f7b");
const crown = team("Royal Order", "royal-order", "#f5c542");
const rocket = team("Orbit Squad", "orbit-squad", "#5aa9ff");
const skull = team("Dead Zone", "dead-zone", "#e2e2ea");

const matches: Match[] = [
  {id: "m1", status: "past", home: ghost, away: night, score: [5, 3], date: "December 6, 2026", time: "7:30 pm"},
  {id: "m2", status: "upcoming", home: blaze, away: volt, date: "January 9, 2027", time: "6:00 pm"},
  {id: "m3", status: "past", home: iron, away: strike, score: [8, 9], date: "December 13, 2026", time: "8:00 pm"},
  {id: "m4", status: "upcoming", home: crown, away: ghost, date: "January 16, 2027", time: "7:00 pm"},
  {id: "m5", status: "past", home: rocket, away: skull, score: [6, 2], date: "December 18, 2026", time: "9:00 pm"},
  {id: "m6", status: "upcoming", home: night, away: iron, date: "January 23, 2027", time: "8:30 pm"},
];

function TeamPhoto({ team }: { team: Team }) {
  return <span className="nx-emblem" style={{ "--team": team.color } as CSSProperties}>
    <span className="nx-emblem-photo">
      <Image src={`/home/matches/${team.photo}.webp`} alt="" fill sizes="(max-width: 984px) 64px, (max-width: 1692px) 6.5vw, 110px" quality={92}/>
    </span>
  </span>;
}

export function MatchGrid() {
  return <div className="nx-match-grid">{matches.map(m => <article key={m.id} className="nx-match-card">
      <div className="nx-versus">
        <TeamPhoto team={m.home}/>
        <span className="nx-score" aria-label={m.score ? `Score ${m.score[0]} to ${m.score[1]}` : "Versus"}>
          <b>{m.score ? m.score[0] : "V"}</b><i/><b>{m.score ? m.score[1] : "S"}</b>
        </span>
        <TeamPhoto team={m.away}/>
      </div>
      <span className="nx-badge">{m.status === "past" ? "Past" : "Upcoming"}</span>
      <h3>{m.home.name} vs {m.away.name}</h3>
      <p className="nx-meta"><span><CalendarDays size={17}/>{m.date}</span><span><Clock3 size={17}/>{m.time}</span></p>
      <Link href="/watch" className="nx-watch">{m.status === "past" ? "View results" : "Match details"} <ArrowUpRight size={18}/></Link>
    </article>)}</div>;
}

export default function EventsSection() {
  return <section className="nx-matches" aria-labelledby="matches-title"><div className="shell">
    <header className="nx-matches-head">
      <h2 id="matches-title">Compete in epic tournaments</h2>
    </header>
    <MatchGrid/>
    <div className="nx-matches-more"><Link href="/esports/tournaments" className="button button-glass"><Swords size={17}/> All tournaments</Link></div>
  </div></section>;
}
