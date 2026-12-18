import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { events, HomeEventsData } from "@/types/template.type";
import SectionHeader from "@/components/ui/SectionHeader";

export default function EventsSection() {
  const [featured, ...upcoming] = events;
  const { kicker, title, action, image, featuredAction, queueTitle, leaderboardLink } = HomeEventsData;
  return <section className="shell cafe-section">
    <SectionHeader kicker={kicker} title={title} href={action.href} action={action.label}/>
    <div className="home-event-grid">
      <div className="cafe-event">
        <Image src={`/art/${image}.webp`} alt="" fill quality={92} sizes="(max-width: 760px) max(650px, 94vw), (max-width: 1444px) 64vw, 880px"/>
        <div className="cafe-event-inner">
          <p className="eyebrow"><CalendarDays size={15}/>{featured.date}</p><h3>{featured.title}</h3>
          <p>{featured.format} · {featured.game}</p>
          <Link className="button button-primary" href={`/esports/tournaments/${featured.slug}`}>{featuredAction} <ArrowUpRight size={16}/></Link>
        </div>
      </div>
      <div className="event-queue"><h3>{queueTitle}</h3>{upcoming.map(event => <Link key={event.slug} href={`/esports/tournaments/${event.slug}`}>
        <span className="eyebrow">{event.date}</span><strong>{event.title}</strong><span>{event.game} · {event.format}</span><ArrowUpRight size={18}/>
      </Link>)}<Link className="text-link" href={leaderboardLink.href}>{leaderboardLink.label} <ArrowUpRight size={16}/></Link></div>
    </div>
  </section>;
}
