import PageIntro from "@/components/sections/shared/PageIntro";
import RentalPlanner from "@/components/sections/rentals/RentalPlanner";
import SectionHeader from "@/components/ui/SectionHeader";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.rentalsPage;

export const metadata = content.metadata;

const checks = content.checks;

export default function RentalsPage() {
  return <div className="shell inner-page">
    <PageIntro label={content.label} title={content.title} description={content.description} art={content.art}/>
    <RentalPlanner/>
    <section className="subsection">
      <SectionHeader kicker={content.kicker} title={content.checklist} description={content.checklistDescription}/>
      <div className="three-grid">{checks.map(([title,copy]) => <article className="info-card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>
  </div>;
}
