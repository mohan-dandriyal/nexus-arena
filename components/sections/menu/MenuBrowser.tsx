"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CakeSlice, CupSoda, Hamburger, Info, LayoutGrid, Pizza, Popcorn } from "lucide-react";
import { CafeMenuData } from "@/types/template.type";
import type { MenuItem } from "@/types/template.type";
import { formatPrice } from "./price";

const { browser: content, categories } = CafeMenuData;
const icons: Record<string, typeof Pizza> = { Popcorn, Hamburger, Pizza, CupSoda, CakeSlice };
const all = "all";
const filters = [
  { id: all, title: content.all, Icon: LayoutGrid },
  ...categories.map(({ id, title, icon }) => ({ id, title, Icon: icons[icon] ?? Popcorn })),
];
const ease = [0.22, 1, 0.36, 1] as const;

function FoodCard({ item, index }: { item: MenuItem; index: number }) {
  const reduce = useReducedMotion();
  return <motion.li
    className="cm-card"
    initial={reduce ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.5, delay: (index % 4) * 0.07, ease }}
  >
    <div className="cm-photo">
      <Image src={`/menu/${item.id}.webp`} alt={item.alt} fill quality={92} sizes="(max-width: 560px) 94vw, (max-width: 1050px) 46vw, 320px"/>
      {item.tag && <span className={`cm-tag is-${item.tag.toLowerCase()}`}>{item.tag}</span>}
    </div>
    <div className="cm-card-body">
      <div className="cm-card-top"><h4>{item.name}</h4><strong>{formatPrice(item.price)}</strong></div>
      <p>{item.description}</p>
    </div>
  </motion.li>;
}

export default function MenuBrowser() {
  const [active, setActive] = useState(all);
  const reduce = useReducedMotion();
  const shown = categories.filter(({ id }) => active === all || id === active);
  const count = shown.reduce((total, { items }) => total + items.length, 0);

  return <section className="cm" id="menu" aria-labelledby="menu-title">
    <header className="cm-head">
      <h2 id="menu-title">{content.title}</h2>
      <p>{content.intro}</p>
    </header>

    <div className="cm-filters" role="group" aria-label={content.filterLabel}>{filters.map(({ id, title, Icon }) =>
      <button key={id} type="button" aria-pressed={id === active} onClick={() => setActive(id)}>
        {id === active && <motion.i layoutId="menu-filter" transition={{ duration: reduce ? 0 : 0.4, ease }}/>}
        <Icon size={20} aria-hidden="true"/><span>{title}</span>
      </button>)}
    </div>
    <p className="sr-only" role="status">{count} {content.countLabel}</p>

    {/* The key remounts the cards on every filter change so they animate in again. */}
    <div className="cm-groups" key={active}>{shown.map(({ id, title, items }) =>
      <section key={id} aria-labelledby={`menu-${id}`}>
        <h3 id={`menu-${id}`}>{title}</h3>
        <ul className="cm-grid">{items.map((item, index) => <FoodCard key={item.id} item={item} index={index}/>)}</ul>
      </section>)}
    </div>

    <p className="cm-note"><Info size={18} aria-hidden="true"/>{content.note}</p>
  </section>;
}
