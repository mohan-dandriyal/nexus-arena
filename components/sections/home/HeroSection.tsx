"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Zap } from "lucide-react";
import { HeroData, UiData } from "@/types/template.type";
import Icon from "@/components/ui/Icon";

const features = HeroData.slides;
const slots = HeroData.quickLinks;

const SLIDE_MS = HeroData.slideMs;
const ease = [.2, .7, .2, 1] as const;

const copyVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: .09, delayChildren: .15 } },
  exit: { transition: { staggerChildren: .04, staggerDirection: -1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: .75, ease } },
  exit: { opacity: 0, y: -18, filter: "blur(6px)", transition: { duration: .35, ease } },
};

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const dragStart = useRef<number | null>(null);
  const slide = features[index];
  const running = !paused && !hovered && !reduce;

  const go = useCallback((next: number) => setIndex((next + features.length) % features.length), []);
  const step = useCallback((direction: number) => setIndex(previous => (previous + direction + features.length) % features.length), []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => step(1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, running, step]);

  return <section className="shell home-arena" aria-label={HeroData.ariaLabel} aria-roledescription="carousel">
    <div className="arena-hero-frame"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onPointerDown={event => { dragStart.current = event.clientX; }}
      onPointerUp={event => {
        if (dragStart.current === null) return;
        const dx = event.clientX - dragStart.current;
        dragStart.current = null;
        if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
      }}
      onKeyDown={event => { if (event.key === "ArrowRight") step(1); if (event.key === "ArrowLeft") step(-1); }}>
      {features.map((feature, i) => <motion.div key={feature.art} className="arena-banner" aria-hidden={i !== index}
        initial={false}
        animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.12 }}
        transition={{ opacity: { duration: reduce ? 0 : 1.1, ease }, scale: { duration: reduce ? 0 : i === index ? 7 : 1.1, ease: i === index ? "linear" : ease } }}>
        <Image src={`/art/${feature.art}.webp`} alt="" fill quality={92} preload={i === 0} sizes="(max-width: 1200px) 1150px, 1490px" style={{ objectPosition: feature.position }}/>
      </motion.div>)}
      <div className="arena-hero-shade"/>
      <div className="arena-hero-glow" aria-hidden="true"/>

      <AnimatePresence mode="wait" initial={!reduce}>
        <motion.div key={slide.label} className="arena-hero-copy" variants={reduce ? undefined : copyVariants} initial="hidden" animate="show" exit="exit" aria-live="polite">
          <motion.div variants={item} className="arena-tag"><Zap size={13} fill="currentColor"/>{slide.tag}</motion.div>
          <h1><motion.span variants={item} className="block">{slide.title}</motion.span><motion.em variants={item} className="block">{slide.accent}</motion.em></h1>
          <motion.p variants={item}>{slide.copy}</motion.p>
          <motion.div variants={item} className="flex flex-wrap gap-3">
            <Link href={slide.href} className="button button-primary">{slide.action}<ArrowUpRight size={17}/></Link>
            <Link href={HeroData.secondaryAction.href} className="button button-glass">{HeroData.secondaryAction.label} <ArrowRight size={16}/></Link>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <motion.aside className="hero-float-card" initial={reduce ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, duration: .8, ease }}>
        <span className="live-dot"/> <div><strong>{HeroData.liveCard.value}</strong><small>{HeroData.liveCard.label}</small></div>
      </motion.aside>

      <div className="arena-hero-controls">
        <div className="arena-slide-select" aria-label={UiData.carousel.select}>
          {features.map((feature, i) => <button key={feature.label} type="button" aria-label={feature.label} aria-pressed={i === index} onClick={() => go(i)}>
            <span className="slide-num">0{i + 1}</span>{feature.label}
            <span className="slide-progress"><span key={`${index}-${i}`} className={i === index ? "is-active" : i < index ? "is-done" : ""} style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? "running" : "paused" }}/></span>
          </button>)}
        </div>
        <div className="flex items-center gap-2">
          <span className="slide-counter"><b>0{index + 1}</b> / 0{features.length}</span>
          {/* <button className="arena-step" type="button" aria-label={paused ? UiData.carousel.play : UiData.carousel.pause} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button> */}
          <button className="arena-step" type="button" aria-label={UiData.carousel.previous} onClick={() => step(-1)}><ChevronLeft size={19}/></button>
          <button className="arena-step" type="button" aria-label={UiData.carousel.next} onClick={() => step(1)}><ChevronRight size={19}/></button>
        </div>
      </div>
    </div>
    <div className="arena-quick-links">
      {slots.map(({ icon, label, detail, href }, i) => <motion.div key={label} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 + i * .1, duration: .6, ease }}>
        <Link href={href}><span className="arena-quick-icon"><Icon name={icon} size={19}/></span><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight className="arena-quick-arrow" size={16}/></Link>
      </motion.div>)}
    </div>
  </section>;
}
