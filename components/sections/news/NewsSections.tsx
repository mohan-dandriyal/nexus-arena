import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/types/template.type";
import type { Article } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";

export function NewsGrid({ exclude }: { exclude?: string }) {
  const posts=articles.filter(article=>article.slug!==exclude);
  return <section className={`subsection club-editorial-grid ${exclude ? "club-editorial-related" : ""}`} aria-label="Blog posts">{posts.map(article=><Link className="club-editorial-card" href={`/blog/${article.slug}`} key={article.slug}>
    <div className="club-blog-photo"><Image src={`/art/${article.art}.webp`} fill alt="" quality={92} sizes="(max-width: 720px) 94vw, 48vw"/></div>
    <div className="club-editorial-copy"><p className="club-kicker">{article.category}</p><h2>{article.title}</h2><p>{article.description}</p><span className="club-text-link">Read article <ArrowUpRight size={17}/></span></div>
  </Link>)}</section>;
}

export function ArticleSection({ article }: { article: Article }) {
  return <>
    <PageIntro label={article.category} title={article.title} description={article.description} art={article.art} back={{ href:"/blog", label:"Blog" }}/>
    <div className="subsection club-article-layout">
      <article className="club-article-body">{article.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</article>
      <aside className="club-article-aside"><p className="club-kicker">Related</p><h2>Plan your next game night.</h2>
        <Link className="club-text-link" href="/games">Game library <ArrowUpRight size={16}/></Link>
        <Link className="club-text-link" href="/esports/tournaments">Tournaments <ArrowUpRight size={16}/></Link>
        <Link className="club-text-link" href="/join">Session planner <ArrowUpRight size={16}/></Link>
      </aside>
    </div>
    <h2 className="inner-heading subsection">More from the Blog</h2><NewsGrid exclude={article.slug}/>
  </>;
}
