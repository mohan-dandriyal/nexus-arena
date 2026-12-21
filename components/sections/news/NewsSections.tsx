import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { articles } from "@/types/template.type";
import type { Article } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.NewsSections;

/**
 * With `exclude` it lists the other articles; without it, the blog page list,
 * which leaves out the first article.
 */
export function NewsGrid({ exclude }: { exclude?: string }) {
  const posts = exclude
    ? articles.filter(article => article.slug !== exclude)
    : articles.slice(1);

  return (
    <section
      className="subsection club-editorial-grid"
      aria-label={content.list}
    >
      {posts.map(article => (
        <Link
          className="club-editorial-card"
          href={`/blog/${article.slug}`}
          key={article.slug}
        >
          <div className="club-blog-photo">
            <Image
              src={`/art/${article.art}.webp`}
              fill
              alt=""
              quality={92}
              sizes="(max-width: 720px) 94vw, 32vw"
            />
          </div>
          <div className="club-editorial-copy">
            <p className="club-kicker">{article.category}</p>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <span className="club-text-link">
              {content.read} <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}

function ArticlePhoto({
  image,
  sizes,
}: {
  image: Article["images"][number];
  sizes: string;
}) {
  return (
    <figure className="post-figure">
      <div className="club-blog-photo">
        <Image
          src={`/art/${image.art}.webp`}
          alt={image.alt}
          fill
          quality={92}
          sizes={sizes}
        />
      </div>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

const sectionId = (index: number) => `part-${index + 1}`;

export function ArticleSection({ article }: { article: Article }) {
  const [wide, ...pair] = article.images;
  const words = article.sections
    .flatMap(({ paragraphs }) => paragraphs)
    .join(" ")
    .split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <>
      <PageIntro
        label={article.category}
        title={article.title}
        description={article.description}
        art={article.art}
        back={{ href: content.backHref, label: content.back }}
      />
      <div className="post-layout">
        <article className="post-body">
          <div className="post-cover">
            <Image
              src={`/art/${article.art}.webp`}
              alt={article.coverAlt}
              fill
              loading="eager"
              quality={92}
              sizes="(max-width: 960px) 94vw, 860px"
            />
          </div>
          <p className="post-meta">
            <span>{article.category}</span>
            <span>
              <Clock3 size={17} aria-hidden="true" />
              {minutes} {content.readTime}
            </span>
          </p>
          {article.sections.map(({ title, paragraphs }, index) => (
            <section key={title} id={sectionId(index)} className="post-part">
              <h2>{title}</h2>
              {paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {index === 0 && (
                <ArticlePhoto
                  image={wide}
                  sizes="(max-width: 960px) 94vw, 860px"
                />
              )}
              {index === 2 && (
                <div className="post-pair">
                  {pair.map(image => (
                    <ArticlePhoto
                      key={image.art}
                      image={image}
                      sizes="(max-width: 960px) 94vw, 420px"
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
          <section className="post-tips">
            <h2>{content.tips}</h2>
            <ul>
              {article.tips.map(tip => (
                <li key={tip}>
                  <Check size={18} aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </article>
        <aside className="post-aside">
          <div className="post-panel">
            <h2>{content.glance}</h2>
            <dl>
              {article.glance.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav className="post-panel" aria-label={content.contents}>
            <h2>{content.contents}</h2>
            <ol>
              {article.sections.map(({ title }, index) => (
                <li key={title}>
                  <a href={`#${sectionId(index)}`}>{title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="post-panel post-links">
            <h2>{content.title}</h2>
            <Link className="club-text-link" href={content.gamesHref}>
              {content.games} <ArrowUpRight size={16} />
            </Link>
            <Link
              className="club-text-link"
              href={content.tournamentsHref}
            >
              {content.tournaments} <ArrowUpRight size={16} />
            </Link>
            <Link className="button button-primary" href={content.plannerHref}>
              {content.planner} <ArrowUpRight size={16} />
            </Link>
          </div>
        </aside>
      </div>
      <h2 className="inner-heading subsection">{content.more}</h2>
      <NewsGrid exclude={article.slug} />
    </>
  );
}
