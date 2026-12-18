import Link from "next/link";
import { ArrowUpRight, Gamepad2, Layers } from "lucide-react";
import { games, GamesData } from "@/types/template.type";
import type { Game } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import { SaveGame } from "./CatalogSection";
import GameCard from "./GameCard";
import SessionGuide from "./SessionGuide";

export default function GameDetails({ game }: { game: Game }) {
  const { labels } = GamesData;
  return <>
    <PageIntro title={game.title} description={game.description} label={game.genre} art={game.art} back={labels.back}/>
    <section className="subsection two-grid">
      <div className="info-card"><h2>{labels.overviewTitle}</h2><p>{game.feature}</p><Link className="text-link" href={labels.arcadeLink.href}>{labels.arcadeLink.label} <ArrowUpRight size={16}/></Link></div>
      <div className="info-card"><p className="icon-row"><Gamepad2 size={20}/> {game.mode}</p><p className="icon-row"><Layers size={20}/> {game.genre}</p><SaveGame slug={game.slug}/></div>
    </section>
    <SessionGuide game={game}/>
    <section className="subsection"><h2 className="inner-heading">{labels.moreTitle}</h2><div className="game-grid">{games.filter(item => item.slug !== game.slug).slice(0, 4).map(item => <GameCard key={item.slug} game={item}/>)}</div></section>
  </>;
}
