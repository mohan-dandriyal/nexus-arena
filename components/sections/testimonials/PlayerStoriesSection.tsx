import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { playerStories, TestimonialData } from "@/types/template.type";

export default function PlayerStoriesSection() {
  return <section className="testimonials-collection" aria-labelledby="player-stories-title">
    <header className="testimonials-heading">
      <div>
        <h2 id="player-stories-title">{TestimonialData.title}</h2>
        <p>{TestimonialData.description}</p>
      </div>
    </header>
    <div className="testimonials-review-grid">
      {playerStories.map((story, index) => <article className="testimonials-review-card" key={story.id}>
        <div className="testimonials-review-photo">
          <Image
            src={`/art/players/${story.image}.webp`}
            alt=""
            fill
            quality={92}
            sizes={index === 0 ? "(max-width: 720px) 94vw, 42vw" : "(max-width: 560px) 94vw, (max-width: 960px) 45vw, 29vw"}
          />
        </div>
        <div className="testimonials-review-copy">
          <p className="testimonials-mode">{story.mode}</p>
          {/* <h3>{story.title}</h3> */}
          <blockquote>
            {/* <Quote className="testimonials-quote-mark" size={23} aria-hidden="true"/> */}
            <p className="my-2">“{story.quote}”</p>
          </blockquote>
          <Link className="testimonials-story-link" href={story.href}>{story.action}<ArrowUpRight size={16}/></Link>
        </div>
      </article>)}
    </div>
  </section>;
}
