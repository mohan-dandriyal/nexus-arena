import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { playerStories, TestimonialData } from "@/types/template.type";

export default function PlayerStoriesSection() {
  return <section className="subsection story-page-grid" aria-label={TestimonialData.kicker}>
    {playerStories.map(story => <article className="story-page-card" key={story.id}>
      <div className="story-page-photo"><Image src={`/art/players/${story.image}.webp`} alt="" fill quality={92} sizes="(max-width: 740px) calc(100vw - 32px), (max-width: 1444px) 47vw, 660px"/></div>
      <div className="story-page-copy">
        <div className="eyebrow">{story.mode}</div>
        <h2>{story.title}</h2>
        <blockquote><Quote size={20} aria-hidden="true"/><p>“{story.quote}”</p></blockquote>
        <p className="story-handle">@{story.handle}</p>
        <p className="story-detail">{story.detail}</p>
        <Link className="text-link" href={story.href}>{story.action}<ArrowUpRight size={16}/></Link>
      </div>
    </article>)}
  </section>;
}
