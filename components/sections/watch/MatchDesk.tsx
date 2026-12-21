import { MatchGrid } from "@/components/sections/home/EventsSection";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.MatchDesk;

export default function MatchDesk() {
  return <section className="subsection match-desk" aria-labelledby="match-desk-title">
    <h2 id="match-desk-title" className="inner-heading">{content.title}</h2>
    <MatchGrid/>
  </section>;
}
