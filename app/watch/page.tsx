import PageIntro from "@/components/sections/shared/PageIntro";
import MatchDesk from "@/components/sections/watch/MatchDesk";
import EditorialSection from "@/components/sections/shared/EditorialSection";
import Link from "next/link";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.watchPage;

export const metadata = content.metadata;

export default function WatchPage() {
  return <div className="shell inner-page">
    <PageIntro label={content.label} title={content.title} description={content.description} art={content.art}/>
    <MatchDesk/>
    <EditorialSection className="subsection" art={content.sectionArt} alt="" kicker="" title={content.sectionTitle}>
      <p>{content.text}</p>
      <Link href={content.href} className="button button-outline">{content.link}</Link>
    </EditorialSection>
  </div>;
}
