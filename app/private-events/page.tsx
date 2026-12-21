import PageIntro from "@/components/sections/shared/PageIntro";
import EditorialSection from "@/components/sections/shared/EditorialSection";
import PrivateEventFormats from "@/components/sections/private-events/PrivateEventFormats";
import Link from "next/link";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.privateEventsPage;

export const metadata = content.metadata;

export default function PrivateEventsPage() {
  return <div className="shell inner-page">
    <PageIntro label={content.label} title={content.title} description={content.description} art={content.art}/>
    <PrivateEventFormats/>
    <EditorialSection className="subsection" art={content.sectionArt} alt={content.alt} kicker={content.kicker} title={content.sectionTitle}>
      <p>{content.text}</p>
      <Link href={content.href} className="button button-outline">{content.link}</Link>
    </EditorialSection>
  </div>;
}
