import PageIntro from "@/components/sections/shared/PageIntro";
import MatchDesk from "@/components/sections/watch/MatchDesk";
import EditorialSection from "@/components/sections/shared/EditorialSection";
import Link from "next/link";

export const metadata = { title: "Watch Parties", description: "Catch big matches, cafe cup finals and esports watch parties on our big screens." };

export default function WatchPage() {
  return <div className="shell inner-page">
    <PageIntro label="Watch Parties" title="Watch the big matches with us" description="Cafe cup finals, pro league nights and esports watch parties on our big screens, with food and drinks delivered to your seat." art="cafe-events"/>
    <MatchDesk/>
    <EditorialSection className="subsection" art="events" alt="" kicker="" title="Play the next one yourself">
      <p>Every watch party is followed by open play on the tournament floor. Check the next cafe cup, sign up your team and take your turn on the big screen.</p>
      <Link href="/esports/tournaments" className="button button-outline">See upcoming tournaments</Link>
    </EditorialSection>
  </div>;
}
