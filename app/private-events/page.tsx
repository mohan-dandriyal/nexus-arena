import PageIntro from "@/components/sections/shared/PageIntro";
import EditorialSection from "@/components/sections/shared/EditorialSection";
import PrivateEventFormats from "@/components/sections/private-events/PrivateEventFormats";
import Link from "next/link";

export const metadata = { title: "Private Gaming Events", description: "Plan a gaming birthday, team social or private esports bracket." };

export default function PrivateEventsPage() {
  return <div className="shell inner-page">
    <PageIntro label="Private Events" title="Get the group in the game." description="Choose a room and a format for your birthday, team social or private bracket." art="club-console"/>
    <PrivateEventFormats/>
    <EditorialSection className="subsection" art="events" alt="Arena gaming stations set up for a group session" kicker="RUN OF SHOW" title="Give each round room.">
      <p>Confirm the player count, decide who runs check-in and leave time for controller swaps or bracket delays.</p>
      <Link href="/faq" className="button button-outline">Read the group FAQs</Link>
    </EditorialSection>
  </div>;
}
