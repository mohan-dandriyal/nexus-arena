import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/types/template.type";
import type { Article } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.NewsSections;

export function NewsGrid({ exclude }: { exclude?: string }) {
  const posts=articles.filter(article=>article.slug!==exclude);
  return <section className={`subsection club-editorial-grid ${exclude ? "club-editorial-related" : ""}`} aria-label={content.list}>{posts.map(article=><Link className="club-editorial-card" href={`/blog/${article.slug}`} key={article.slug}>
    <div className="club-blog-photo"><Image src={`/art/${article.art}.webp`} fill alt="" quality={92} sizes="(max-width: 720px) 94vw, 48vw"/></div>
    <div className="club-editorial-copy"><p className="club-kicker">{article.category}</p><h2>{article.title}</h2><p>{article.description}</p><span className="club-text-link">{content.read} <ArrowUpRight size={17}/></span></div>
  </Link>)}</section>;
}

export function ArticleSection({ article }: { article: Article }) {
  return <>
    <PageIntro label={article.category} title={article.title} description={article.description} art={article.art} back={{ href:content.backHref, label:content.back }}/>
    <div className="subsection club-article-layout">
      <article className="club-article-body">{article.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</article>
      <aside className="club-article-aside"><p className="club-kicker">{content.related}</p><h2>{content.title}</h2>
        <Link className="club-text-link" href={content.gamesHref}>{content.games} <ArrowUpRight size={16}/></Link>
        <Link className="club-text-link" href={content.tournamentsHref}>{content.tournaments} <ArrowUpRight size={16}/></Link>
        <Link className="club-text-link" href={content.plannerHref}>{content.planner} <ArrowUpRight size={16}/></Link>
      </aside>
    </div>
    <h2 className="inner-heading subsection">{content.more}</h2><NewsGrid exclude={article.slug}/>
  </>;
}
