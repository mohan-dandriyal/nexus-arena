import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const formats = [
  { title: "Birthday party", art: "cafe-lounge", copy: "A private console lounge for up to 12 guests, two hours of games, pizza and drinks, and a host who runs the rounds." },
  { title: "Team social", art: "cafe-stations", copy: "Book a row of PCs side by side, mix newcomers with regular players and finish with a friendly match and food from the bar." },
  { title: "Private tournament", art: "cafe-events", copy: "Your own bracket on the tournament floor with check-in, game rules, the big screen for finals and prizes at the end." },
];

export default function PrivateEventFormats() {
  return <section className="subsection">
    <SectionHeader title="Party and group packages" description="Pick a package, tell us your group size and date, and we’ll get the room, games and food ready."/>
    <div className="three-grid">{formats.map(format => <article className="venue-group-card" key={format.title}>
      <div className="rental-image"><Image src={`/art/${format.art}.webp`} fill alt="" quality={92} sizes="(max-width: 690px) 92vw, 33vw"/></div>
      <div className="info-card"><h3>{format.title}</h3><p>{format.copy}</p><Link href="/join#reservation" className="text-link">Book this package <ArrowUpRight size={16}/></Link></div>
    </article>)}</div>
  </section>;
}
