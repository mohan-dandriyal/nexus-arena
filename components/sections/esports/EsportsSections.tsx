import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Flag, Trophy } from "lucide-react";
import { events, EventsData, teams, TeamsData } from "@/types/template.type";
import type { Event } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import Icon from "@/components/ui/Icon";
import EventGuide from "./EventGuide";
import EventInterest from "./EventInterest";

const { labels, hubLinks } = EventsData;

export function EventList() {
  return <section className="subsection nx-tour-grid" aria-label={labels.listLabel}>
    {events.map(event => <article key={event.slug} className="nx-tour-card">
      <div className="nx-tour-photo">
        <Image src={`/art/${event.art}.webp`} alt="" fill quality={92} sizes="(max-width: 700px) 94vw, (max-width: 1050px) 46vw, 420px"/>
        <span className="nx-tour-prize"><Trophy size={16}/>{event.prize}</span>
      </div>
      <div className="nx-tour-body">
        <p className="nx-tour-date"><CalendarDays size={16}/>{event.date}</p>
        <h3>{event.title}</h3>
        <p>{event.game} · {event.format}</p>
        <Link href={`/esports/tournaments/${event.slug}`} className="nx-watch">Event details <ArrowUpRight size={18}/></Link>
      </div>
    </article>)}
  </section>;
}
export function EsportsHub() {
  return <><section className="subsection"><div className="three-grid">{hubLinks.map(({ icon, title, href, copy }) => <Link key={href} href={href} className="info-card"><Icon name={icon} size={25}/><h2>{title}</h2><p>{copy}</p><ArrowUpRight size={18}/></Link>)}</div></section><h2 className="inner-heading mt-9">{labels.upcomingTitle}</h2><EventList/></>;
}

export function EventDetails({ event }: { event: Event }) {
  return <>
    <PageIntro title={event.title} description={event.description} label={event.game} art={event.art} back={labels.back}/>
    <section className="subsection two-grid">
      <div className="info-card"><h2>{labels.infoTitle}</h2><p className="icon-row"><CalendarDays size={18}/>{event.date}</p><p className="icon-row"><Flag size={18}/>{event.format}</p><p className="icon-row"><Trophy size={18}/>{event.prize} {labels.prizeSuffix}</p></div>
      <div className="info-card"><h2>{labels.saveTitle}</h2><p>{labels.saveCopy}</p><EventInterest slug={event.slug} saveLabel={labels.save} savedLabel={labels.saved}/></div>
    </section>
    <EventGuide event={event}/>
  </>;
}

const teamPhoto = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export function TeamsSection() {
  return <section className="subsection nx-team-grid" aria-label={TeamsData.ariaLabel}>{teams.map((team, index) => <article className="nx-team-card" key={team.name}>
    <div className="nx-team-photo"><Image src={`/home/matches/${teamPhoto(team.name)}.webp`} alt={`${team.name} team crest`} fill quality={92} sizes="(max-width: 700px) 40vw, 200px"/></div>
    <div>
      <span className="nx-badge">#{index + 1} · {team.region}</span>
      <h3>{team.name}</h3>
      <p>{team.style}</p>
      <p className="nx-team-wins"><Trophy size={16}/>{team.wins} {TeamsData.winsSuffix} · {team.points.toLocaleString("en-US")} pts</p>
    </div>
  </article>)}</section>;
}

export function LeaderboardSection() {
  const { caption, columns } = TeamsData.leaderboard;
  return <section className="subsection table-wrap"><table><caption className="sr-only">{caption}</caption><thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead><tbody>{teams.map((team, index) => <tr key={team.name}><td>{index + 1}</td><th scope="row">{team.name}</th><td>{team.region}</td><td>{team.wins}</td><td>{team.points.toLocaleString("en-US")}</td></tr>)}</tbody></table></section>;
}

export function ScheduleSection() {
  return <section className="subsection event-schedule" aria-label={labels.scheduleLabel}>{events.map(event => <Link key={event.slug} href={`/esports/tournaments/${event.slug}`} className="info-card"><span className="eyebrow"><CalendarDays size={18}/>{event.date}</span><h2>{event.title}</h2><span>{event.game}</span><ArrowUpRight size={18}/></Link>)}</section>;
}
