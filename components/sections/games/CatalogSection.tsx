"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Bookmark, Search } from "lucide-react";
import { gameGenres, games, GamesData } from "@/types/template.type";
import GameCard from "./GameCard";

const labels = GamesData.labels;
const categories = [labels.all, ...gameGenres];
const storageKey = "nexus-library";
const savedChanged = "nexus-library-changed";
const empty = "[]";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(savedChanged, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(savedChanged, callback);
  };
}

function readSaved() {
  return localStorage.getItem(storageKey) ?? empty;
}

export function SaveGame({ slug }: { slug: string }) {
  const saved: string[] = JSON.parse(useSyncExternalStore(subscribe, readSaved, () => empty));
  const active = saved.includes(slug);
  return <button className="button button-primary" type="button" aria-pressed={active} onClick={() => {
    const latest: string[] = JSON.parse(readSaved());
    localStorage.setItem(storageKey, JSON.stringify(latest.includes(slug) ? latest.filter(item => item !== slug) : [...latest, slug]));
    window.dispatchEvent(new Event(savedChanged));
  }}><Bookmark size={18} fill={active ? "currentColor" : "none"}/>{active ? labels.saved : labels.save}</button>;
}

export function LibrarySection() {
  const saved: string[] = JSON.parse(useSyncExternalStore(subscribe, readSaved, () => empty));
  const items = games.filter(game => saved.includes(game.slug));
  return <section className="subsection" aria-label={labels.libraryEmptyTitle}>
    {items.length ? <div className="game-grid">{items.map(game => <GameCard key={game.slug} game={game}/>)}</div> : <div className="empty-state">
      <Bookmark size={27}/><h2>{labels.libraryEmptyTitle}</h2><p>{labels.libraryEmptyCopy}</p><Link href={labels.libraryBrowse.href} className="button button-primary">{labels.libraryBrowse.label}</Link>
    </div>}
  </section>;
}

export default function CatalogSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(labels.all);
  const filtered = games.filter(game => (category === labels.all || game.genre === category) && `${game.title} ${game.genre}`.toLowerCase().includes(query.trim().toLowerCase()));

  return <section className="subsection" aria-label="Browse games">
    <div className="catalog-tools">
      <div className="flex flex-wrap gap-2" aria-label={labels.filterLabel}>{categories.map(item => <button type="button" className="filter-chip" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <label id="search" className="search-field"><Search size={18}/><input aria-label={labels.searchPlaceholder} placeholder={labels.searchPlaceholder} value={query} onChange={event => setQuery(event.target.value)}/></label>
    </div>
    <p className="result-count" role="status">{filtered.length} {filtered.length === 1 ? labels.gameSingular : labels.gamePlural}</p>
    {filtered.length ? <div className="game-grid">{filtered.map(game => <GameCard key={game.slug} game={game}/>)}</div> : <div className="empty-state"><h2>{labels.noResults}</h2><button className="button button-outline" onClick={() => { setQuery(""); setCategory(labels.all); }}>{labels.clear}</button></div>}
  </section>;
}
