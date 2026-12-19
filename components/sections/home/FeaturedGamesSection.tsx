import { games, HomeGamesData } from "@/types/template.type";
import GameCard from "@/components/sections/games/GameCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FeaturedGamesSection() {
  const { title, description, action, count } = HomeGamesData;
  return <section className="nx-games">
    <div className="shell"><SectionHeader title={title} description={description} href={action.href} action={action.label}/>
    <div className="game-grid">{games.slice(0, count).map(game => <GameCard key={game.slug} game={game}/>)}</div></div>
  </section>;
}
