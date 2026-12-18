import Link from "next/link";
import { ArrowUpRight, CalendarDays, Flag, Trophy, Users } from "lucide-react";
import { events, EventsData, teams, TeamsData } from "@/types/template.type";
import type { Event } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import Icon from "@/components/ui/Icon";
import EventGuide from "./EventGuide";
import EventInterest from "./EventInterest";

const { labels, hubLinks } = EventsData;

export function EventList() {
  return <section className="subsection" aria-label={labels.listLabel}><div className="three-grid">{events.map(event => <Link className="info-card event-card" key={event.slug} href={`/esports/tournaments/${event.slug}`}>
    <span className="eyebrow"><CalendarDays size={15}/>{event.date}</span><h3>{event.title}</h3><p>{event.game} · {event.format}</p><div className="event-meta"><span><Trophy size={17}/>{event.prize} {labels.prizeSuffix}</span><ArrowUpRight size={18}/></div>
  </Link>)}</div></section>;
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

export function TeamsSection() {
  return <section className="subsection two-grid" aria-label={TeamsData.ariaLabel}>{teams.map(team => <article className="info-card" key={team.name}><span className="eyebrow"><Users size={17}/>{team.region}</span><h2>{team.name}</h2><p>{team.style}</p><p>{team.wins} {TeamsData.winsSuffix}</p></article>)}</section>;
}

export function LeaderboardSection() {
  const { caption, columns } = TeamsData.leaderboard;
  return <section className="subsection table-wrap"><table><caption>{caption}</caption><thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead><tbody>{teams.map((team, index) => <tr key={team.name}><td>{index + 1}</td><th scope="row">{team.name}</th><td>{team.region}</td><td>{team.wins}</td><td>{team.points.toLocaleString("en-US")}</td></tr>)}</tbody></table></section>;
}

export function ScheduleSection() {
  return <section className="subsection event-schedule" aria-label={labels.scheduleLabel}>{events.map(event => <Link key={event.slug} href={`/esports/tournaments/${event.slug}`} className="info-card"><span className="eyebrow"><CalendarDays size={18}/>{event.date}</span><h2>{event.title}</h2><span>{event.game}</span><ArrowUpRight size={18}/></Link>)}</section>;
}
