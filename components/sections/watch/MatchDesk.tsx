import { MatchGrid } from "@/components/sections/home/EventsSection";

export default function MatchDesk() {
  return <section className="subsection match-desk" aria-labelledby="match-desk-title">
    <h2 id="match-desk-title" className="inner-heading">On the big screen</h2>
    <MatchGrid/>
  </section>;
}
