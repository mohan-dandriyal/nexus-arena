import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, Swords } from "lucide-react";

import { InnerContent } from "@/types/template.type";

const content = InnerContent.MatchGrid;
type Team = (typeof content.teams)[keyof typeof content.teams];
const teams: Record<string, Team> = content.teams;
const matches = content.matches.map(match => ({
  ...match, home: teams[match.home], away: teams[match.away],
}));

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
        <span className="nx-score" aria-label={m.score ? `${content.score} ${m.score[0]} ${content.to} ${m.score[1]}` : content.versus}>
          <b>{m.score ? m.score[0] : content.letters[0]}</b><i/><b>{m.score ? m.score[1] : content.letters[1]}</b>
        </span>
        <TeamPhoto team={m.away}/>
      </div>
      <span className="nx-badge">{m.status === "past" ? content.past : content.upcoming}</span>
      <h3>{m.home.name} {content.vs} {m.away.name}</h3>
      <p className="nx-meta"><span><CalendarDays size={17}/>{m.date}</span><span><Clock3 size={17}/>{m.time}</span></p>
      <Link href={content.href} className="nx-watch">{m.status === "past" ? content.results : content.details} <ArrowUpRight size={18}/></Link>
    </article>)}</div>;
}

export default function EventsSection() {
  return <section className="nx-matches" aria-labelledby="matches-title"><div className="shell">
    <header className="nx-matches-head">
      <h2 id="matches-title">{content.title}</h2>
    </header>
    <MatchGrid/>
    <div className="nx-matches-more"><Link href={content.moreHref} className="button button-glass"><Swords size={17}/> {content.more}</Link></div>
  </div></section>;
}
