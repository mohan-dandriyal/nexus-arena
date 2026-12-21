"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { lockScroll } from "@/components/ui/SmoothScroll";
import { GalleryData, InnerContent } from "@/types/template.type";

const content = InnerContent.GalleryBrowser;
const photos = GalleryData.items;
const all = content.all;
const categories = [all, ...Array.from(new Set(photos.map(photo => photo.tag)))];
const inCategory = (category: string) => photos.filter(photo => category === all || photo.tag === category);

const ease = [0.22, 1, 0.36, 1] as const;

/** Tile sizes that always fill complete rows, whatever the number of photos. */
function tileClass(index: number, count: number) {
  if (count === 1) return "is-full";
  if (count % 2 === 0 && count <= 4) return "is-half";
  if (index === 0) return "is-feature";
  // After the feature block come rows of three; half-width tiles at the end absorb any remainder.
  const halves = [0, 4, 2][(count - 3) % 3];
  return index >= count - halves ? "is-half" : "";
}

type Origin = { x: number; y: number; scale: number };
const centre: Origin = { x: 0, y: 40, scale: 0.9 };

// The popup grows out of the clicked tile and shrinks back into it.
// One transform string (not x/y/scale) lets the browser run it off the main thread.
const panel = {
  closed: ({ x, y, scale }: Origin) => ({ opacity: 0, transform: `translate(${x}px, ${y}px) scale(${scale})` }),
  open: { opacity: 1, transform: "translate(0px, 0px) scale(1)" },
};
const slide = {
  enter: (direction: number) => ({ opacity: 0, x: `${direction * 12}%`, scale: 1.03 }),
  show: { opacity: 1, x: "0%", scale: 1 },
  leave: (direction: number) => ({ opacity: 0, x: `${direction * -12}%`, scale: 0.98 }),
};

export default function GalleryBrowser() {
  const [category, setCategory] = useState(all);
  const [open, setOpen] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [origin, setOrigin] = useState(centre);
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const shown = inCategory(category);
  const current = open === null ? null : shown[open];

  function measure(index: number): Origin {
    const tile = grid.current?.children[index]?.getBoundingClientRect();
    if (reduce || !tile || tile.bottom < 0 || tile.top > window.innerHeight) return centre;
    return {
      x: tile.left + tile.width / 2 - window.innerWidth / 2,
      y: tile.top + tile.height / 2 - window.innerHeight / 2,
      scale: tile.width / Math.min(1100, window.innerWidth * 0.92),
    };
  }

  function show(index: number) {
    setOrigin(measure(index));
    setDirection(0);
    setOpen(index);
    if (!dialog.current?.open) dialog.current?.showModal();
    lockScroll(true);
  }

  function hide() {
    if (open === null) return;
    setOrigin(measure(open));
    setOpen(null);
  }

  function goTo(index: number, towards: number) {
    setDirection(towards);
    setOpen((index + shown.length) % shown.length);
  }
  const step = (by: number) => { if (open !== null) goTo(open + by, by); };

  function finishClose() {
    dialog.current?.close();
    lockScroll(false);
  }

  useEffect(() => () => lockScroll(false), []);

  // Keep the active thumbnail in view.
  useEffect(() => {
    if (open === null) return;
    const strip = thumbs.current;
    const thumb = strip?.children[open] as HTMLElement | undefined;
    if (strip && thumb) strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
  }, [open]);

  return <section className="subsection gl" aria-labelledby="gallery-title">
    <header className="gl-head">
      <div><h2 id="gallery-title">{content.title}</h2><p>{content.intro}</p></div>
      <div className="gl-filters" role="group" aria-label={content.filter}>{categories.map(item =>
        <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>
          {item === category && <motion.i layoutId="gallery-filter" transition={{ duration: reduce ? 0 : 0.4, ease }}/>}
          <span>{item} <small>{inCategory(item).length}</small></span>
        </button>)}
      </div>
    </header>

    <ul className="gl-grid" ref={grid}>{shown.map((photo, index) =>
      <motion.li
        key={`${category}-${photo.art}`}
        className={tileClass(index, shown.length)}
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease }}
      >
        <button type="button" onClick={() => show(index)} aria-label={`${content.enlarge}: ${photo.title}`}>
          <Image src={`/art/${photo.art}.webp`} alt="" fill quality={92} sizes="(max-width: 640px) 94vw, (max-width: 1050px) 94vw, 880px"/>
          <span className="gl-caption"><small>{photo.tag}</small><strong>{photo.title}</strong></span>
          <span className="gl-zoom" aria-hidden="true"><Expand size={18}/></span>
        </button>
      </motion.li>)}
    </ul>

    <dialog
      ref={dialog}
      className="gl-popup"
      aria-label={current?.title ?? content.photo}
      onCancel={event => { event.preventDefault(); hide(); }}
      onClose={() => { setOpen(null); lockScroll(false); }}
      onKeyDown={event => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      <AnimatePresence custom={origin} onExitComplete={finishClose}>
        {current && open !== null && <motion.div key="popup" className="gl-stage" initial="closed" animate="open" exit="closed">
          <motion.div
            className="gl-backdrop"
            onClick={hide}
            variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
            transition={{ duration: reduce ? 0 : 0.4 }}
          />
          <motion.div
            className="gl-panel"
            custom={origin}
            variants={panel}
            transition={{ duration: reduce ? 0 : 0.55, ease, opacity: { duration: reduce ? 0 : 0.3 } }}
          >
            <div className="gl-photo">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={current.art}
                  className="gl-slide"
                  style={{ backgroundImage: `url(/art/cards/${current.art}.webp)` }}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="show"
                  exit="leave"
                  transition={{ duration: reduce ? 0 : 0.5, ease }}
                  drag={shown.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 70) step(info.offset.x < 0 ? 1 : -1); }}
                >
                  <Image src={`/art/${current.art}.webp`} alt={current.title} fill quality={92} sizes="(max-width: 1200px) 92vw, 1100px" draggable={false}/>
                </motion.div>
              </AnimatePresence>
              {shown.length > 1 && <>
                <button type="button" className="gl-arrow is-prev" onClick={() => step(-1)} aria-label={content.previous}><ChevronLeft size={26}/></button>
                <button type="button" className="gl-arrow is-next" onClick={() => step(1)} aria-label={content.next}><ChevronRight size={26}/></button>
              </>}
              <button type="button" className="gl-close" onClick={hide} aria-label={content.close}><X size={22}/></button>
            </div>
            <div className="gl-info" aria-live="polite">
              <p><small>{current.tag}</small><strong>{current.title}</strong></p>
              <span>{open + 1} / {shown.length}</span>
            </div>
            {shown.length > 1 && <div className="gl-thumbs" ref={thumbs} role="group" aria-label={content.thumbs}>{shown.map((photo, index) =>
              <button key={photo.art} type="button" aria-label={photo.title} aria-current={index === open} onClick={() => { if (index !== open) goTo(index, index > open ? 1 : -1); }}>
                <Image src={`/art/cards/${photo.art}.webp`} alt="" fill quality={92} sizes="110px"/>
              </button>)}
            </div>}
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </dialog>
  </section>;
}
