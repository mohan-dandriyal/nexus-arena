import Link from "next/link";
import { ArrowUpRight, Gamepad2, Layers, MonitorPlay } from "lucide-react";
import { games, GamesData } from "@/types/template.type";
import type { Game } from "@/types/template.type";
import PageIntro from "../shared/PageIntro";
import GameCard from "./GameCard";
import SessionGuide from "./SessionGuide";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.GameDetails;

export default function GameDetails({ game }: { game: Game }) {
  const { labels } = GamesData;
  return <>
    <PageIntro title={game.title} description={game.description} label={game.genre} art={game.art} back={{label:content.back,href:content.backHref}}/>
    <section className="club-game-overview subsection" aria-label={content.overview}>
      <div><h2>{labels.overviewTitle}</h2><p>{game.feature}</p></div>
      <aside><p className="icon-row"><Gamepad2 size={20}/> {game.mode}</p><p className="icon-row"><Layers size={20}/> {game.genre}</p><p className="icon-row"><MonitorPlay size={20}/> {content.zones}</p>
        <Link className="button button-primary" href={labels.book.href}>{labels.book.label} <ArrowUpRight size={16}/></Link>
      </aside>
    </section>
    <SessionGuide game={game}/>
    <section className="subsection"><h2 className="inner-heading">{labels.moreTitle}</h2><div className="game-grid">{games.filter(item => item.slug !== game.slug).slice(0, 4).map(item => <GameCard key={item.slug} game={item}/>)}</div></section>
  </>;
}
