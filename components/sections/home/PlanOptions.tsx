import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PlanOptions() {
  return <section className="club-services shell" aria-labelledby="service-title">
    <div className="club-services-image"><Image src="/art/club-console.webp" fill alt="Private console lounge with seating and a large game screen" quality={92} sizes="(max-width: 720px) 94vw, 57vw"/></div>
    <div className="club-services-copy"><p className="club-kicker">Groups & Rentals</p><h2 id="service-title">Bring the whole squad.</h2>
      <Link href="/private-events"><span><strong>Private Events</strong><small>Birthdays, team socials and private gaming brackets.</small></span><ArrowUpRight size={21}/></Link>
      <Link href="/rentals"><span><strong>Equipment Rentals</strong><small>PC, console and racing setups for off-site events.</small></span><ArrowUpRight size={21}/></Link>
    </div>
  </section>;
}
