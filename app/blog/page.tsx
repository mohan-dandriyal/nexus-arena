import PageIntro from "@/components/sections/shared/PageIntro";
import { NewsGrid } from "@/components/sections/news/NewsSections";

export const metadata = { title:"Blog", description:"Gaming guides, tournament previews and group-session tips from Nexus Arena." };

export default function BlogPage() {
  return <div className="shell inner-page">
    <PageIntro title="Blog" label="Blog" description="Guides for your first session, tactics to practice with your squad, and notes from the competition floor." art="club-event"/>
    <NewsGrid/>
  </div>;
}
