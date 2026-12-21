import PageIntro from "@/components/sections/shared/PageIntro";
import { NewsGrid } from "@/components/sections/news/NewsSections";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.blogPage;

export const metadata = content.metadata;

export default function BlogPage() {
  return <div className="shell inner-page">
    <PageIntro title={content.title} label={content.label} description={content.description} art={content.art}/>
    <NewsGrid/>
  </div>;
}
