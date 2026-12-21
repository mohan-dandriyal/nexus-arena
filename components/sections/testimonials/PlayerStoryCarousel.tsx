"use client";

import { InnerContent } from "@/types/template.type";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { playerStories, UiData } from "@/types/template.type";

const ease = [.2, .7, .2, 1] as const;

export default function PlayerStoryCarousel() {
  const [[active, direction], setState] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = playerStories.length;
  const previous = (active + total - 1) % total;
  const next = (active + 1) % total;
  const story = playerStories[active];

  const goTo = (index: number, dir: number) => setState([(index + total) % total, dir]);

  useEffect(() => {
    if (hovered || reduceMotion) return;
    const timer = window.setTimeout(() => setState(([index]) => [(index + 1) % total, 1]), 7000);
    return () => window.clearTimeout(timer);
  }, [active, hovered, reduceMotion, total]);

  return <div className="story-carousel" role="region" aria-roledescription="carousel" aria-label={UiData.storiesCarouselLabel} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <div className="story-stage">
      {[previous, next].map(index => <button
        key={index === previous ? "left" : "right"}
        className={`story-side ${index === previous ? "story-side-left" : "story-side-right"}`}
        type="button"
        aria-label={`${InnerContent.storyLabels.show} ${playerStories[index].title}`}
        onClick={() => goTo(index, index === previous ? -1 : 1)}
      >
        <AnimatePresence initial={false}>
          <motion.span key={index} className="story-side-img" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7, ease }}>
            <Image src={`/art/players/${playerStories[index].image}.webp`} alt="" fill quality={92} sizes="(max-width: 740px) 1px, 280px"/>
          </motion.span>
        </AnimatePresence>
      </button>)}
      <div className="story-current" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.article
            key={story.id}
            className="story-feature"
            aria-label={`${InnerContent.storyLabels.story} ${active + 1} ${InnerContent.storyLabels.of} ${total}`}
            custom={direction}
            initial={reduceMotion ? false : { opacity: 0, x: direction * 70, scale: .97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -70, scale: .97 }}
            transition={{ duration: .65, ease }}
          >
            <div className="story-feature-copy">
              <div className="eyebrow">{story.mode}</div>
              <h3>{story.title}</h3>
              <blockquote><Quote size={23} aria-hidden="true"/><p>“{story.quote}”</p></blockquote>
              <p className="story-handle">@{story.handle}</p>
            </div>
            <div className="story-feature-photo"><Image src={`/art/players/${story.image}.webp`} alt="" fill quality={92} sizes="(max-width: 560px) 90vw, (max-width: 740px) 47vw, (max-width: 1050px) 37vw, 450px"/></div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
    <div className="story-controls">
      <button type="button" className="arena-step" aria-label={UiData.carousel.previous} onClick={() => goTo(active - 1, -1)}><ChevronLeft size={19}/></button>
      <div className="story-dots" aria-label={UiData.carousel.select}>
        {playerStories.map(({ id, title }, index) => <button type="button" key={id} aria-label={title} aria-pressed={active === index} onClick={() => goTo(index, index > active ? 1 : -1)}/>)}
      </div>
      <button type="button" className="arena-step" aria-label={UiData.carousel.next} onClick={() => goTo(active + 1, 1)}><ChevronRight size={19}/></button>
    </div>
  </div>;
}
