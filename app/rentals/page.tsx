import PageIntro from "@/components/sections/shared/PageIntro";
import RentalPlanner from "@/components/sections/rentals/RentalPlanner";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata = { title: "Gaming Equipment Rentals", description: "Compare PC, console and racing setups and export a rental planning brief." };

const checks = [
  ["Room and power", "Record your floor layout, power outlets, network access and cable routes. Set aside room for players to queue and move around each station."],
  ["Setup window", "Allow time before doors open to test displays, controllers, audio and all game accounts on the same network."],
  ["Pickup and handover", "Write down the delivery window, return date and person responsible for checking off the equipment list."],
];

export default function RentalsPage() {
  return <div className="shell inner-page">
    <PageIntro label="Rentals" title="Take the setup with you." description="Compare PC, console and sim equipment for your own game night or event. Create a planning brief with equipment and quantities." art="club-pc"/>
    <RentalPlanner/>
    <section className="subsection">
      <SectionHeader kicker="EVENT CHECKLIST" title="Before equipment arrives" description="The planner creates a reference brief. Availability, delivery and pricing are subject to confirmation."/>
      <div className="three-grid">{checks.map(([title,copy]) => <article className="info-card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>
  </div>;
}
