import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, ArticlesData } from "@/types/template.type";
import type { Article } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import PlayGuide from "../shared/PlayGuide";

export function NewsGrid({ exclude }: { exclude?: string }) {
  return <section className="subsection three-grid" aria-label={ArticlesData.ariaLabel}>{articles.filter(article => article.slug !== exclude).map(article => <Link key={article.slug} className="game-card story-card" href={`/news/${article.slug}`}>
    <div className="game-cover"><Image src={`/art/${article.art}.webp`} alt="" fill quality={92} sizes="(max-width: 690px) calc(100vw - 32px), (max-width: 1444px) 31vw, 435px"/></div>
    <div className="game-meta"><div><span>{article.category}</span><h3>{article.title}</h3><p>{article.description}</p></div><span className="card-arrow"><ArrowUpRight size={18}/></span></div>
  </Link>)}</section>;
}

export function ArticleSection({ article }: { article: Article }) {
  return <><PageIntro label={article.category} title={article.title} description={article.description} art={article.art} back={ArticlesData.back}/>
    <article className="subsection prose-panel">{article.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</article>
    <PlayGuide guide="news"/>
    <h2 className="inner-heading mt-10">{ArticlesData.moreTitle}</h2><NewsGrid exclude={article.slug}/>
  </>;
}
