import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/types/template.type";

export default function BlogPreview() {
  return <section className="shell club-blog-preview" aria-labelledby="blog-preview-title">
    <header className="club-section-head"><div><h2 id="blog-preview-title">Guides for game night.</h2></div><Link href="/blog" className="club-text-link">All posts <ArrowUpRight size={18}/></Link></header>
    <div className="club-blog-preview-grid">{articles.slice(0, 3).map(article => <Link key={article.slug} href={`/blog/${article.slug}`}>
      <div className="club-blog-photo"><Image src={`/art/${article.art}.webp`} alt="" fill quality={92} sizes="(max-width: 720px) 94vw, 32vw"/></div>
      <p className="club-kicker">{article.category}</p><h3>{article.title}</h3><span>{article.description}</span>
    </Link>)}</div>
  </section>;
}
