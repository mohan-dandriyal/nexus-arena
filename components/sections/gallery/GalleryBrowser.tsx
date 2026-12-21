"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GalleryData } from "@/types/template.type";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.GalleryBrowser;

const photos = GalleryData.items;
const all = content.all;
const categories = [all, ...Array.from(new Set(photos.map(photo => photo.tag)))];

export default function GalleryBrowser() {
  const [category, setCategory] = useState(all);
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = photos.filter(photo => category === all || photo.tag === category);

  const step = useCallback((by: number) => setOpen(index => index === null ? index : (index + by + shown.length) % shown.length), [shown.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open === null ? null : shown[open];

  return <section className="subsection nx-gallery" aria-labelledby="gallery-title">
    <header className="nx-gallery-head">
      <h2 id="gallery-title">{content.title}</h2>
      <div className="nx-gallery-filters" role="group" aria-label={content.filter}>{categories.map(item =>
        <button key={item} type="button" className="filter-chip" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
    </header>
    <ul className="nx-gallery-grid">{shown.map((photo, index) => <li key={photo.art + photo.title} className={index % 5 === 0 ? "is-wide" : undefined}>
      <button type="button" onClick={() => setOpen(index)} aria-label={`${content.enlarge}: ${photo.title}`}>
        <Image src={`/art/${photo.art}.webp`} alt="" fill quality={92} sizes="(max-width: 640px) 94vw, (max-width: 1050px) 46vw, 31vw"/>
        <span className="nx-gallery-caption"><small>{photo.tag}</small><strong>{photo.title}</strong></span>
        <span className="nx-gallery-zoom" aria-hidden="true"><Expand size={18}/></span>
      </button>
    </li>)}</ul>

    <dialog ref={dialog} className="nx-lightbox" aria-label={current?.title ?? content.photo} onClose={() => setOpen(null)} onClick={event => { if (event.target === event.currentTarget) setOpen(null); }}>
      {current && <>
        <figure>
          <div className="nx-lightbox-photo"><Image src={`/art/${current.art}.webp`} alt={current.title} fill quality={92} sizes="92vw"/></div>
          <figcaption><small>{current.tag}</small> {current.title} <span>{(open ?? 0) + 1} / {shown.length}</span></figcaption>
        </figure>
        <button type="button" className="nx-lightbox-close" onClick={() => setOpen(null)} aria-label={content.close}><X size={22}/></button>
        <button type="button" className="nx-lightbox-prev" onClick={() => step(-1)} aria-label={content.previous}><ChevronLeft size={26}/></button>
        <button type="button" className="nx-lightbox-next" onClick={() => step(1)} aria-label={content.next}><ChevronRight size={26}/></button>
      </>}
    </dialog>
  </section>;
}
