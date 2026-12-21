"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { gameGenres, games, GamesData } from "@/types/template.type";
import GameCard from "./GameCard";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.CatalogSection;

const labels = GamesData.labels;
const categories = [labels.all, ...gameGenres];
export default function CatalogSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(labels.all);
  const filtered = games.filter(game => (category === labels.all || game.genre === category) && `${game.title} ${game.genre}`.toLowerCase().includes(query.trim().toLowerCase()));

  return <section className="subsection" aria-label={content.label}>
    <div className="catalog-tools">
      <div className="flex flex-wrap gap-2" aria-label={labels.filterLabel}>{categories.map(item => <button type="button" className="filter-chip" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <label id="search" className="search-field"><Search size={18}/><input aria-label={labels.searchPlaceholder} placeholder={labels.searchPlaceholder} value={query} onChange={event => setQuery(event.target.value)}/></label>
    </div>
    <p className="result-count" role="status">{filtered.length} {filtered.length === 1 ? labels.gameSingular : labels.gamePlural}</p>
    {filtered.length ? <div className="game-grid">{filtered.map(game => <GameCard key={game.slug} game={game}/>)}</div> : <div className="empty-state"><h2>{labels.noResults}</h2><button className="button button-outline" onClick={() => { setQuery(""); setCategory(labels.all); }}>{labels.clear}</button></div>}
  </section>;
}
