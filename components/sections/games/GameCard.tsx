import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Game } from "@/types/template.type";

export default function GameCard({ game }: { game: Game }) {
  return <Link href={`/games/${game.slug}`} className="game-card">
    <div className="game-cover"><Image src={`/art/${game.art}.webp`} alt="" fill quality={92} sizes="(max-width: 850px) 48vw, (max-width: 1444px) 24vw, 323px"/>{game.badge && <span className={`game-badge badge-${game.badge.toLowerCase()}`}>{game.badge}</span>}</div>
    <div className="game-meta"><div><span>{game.genre}</span><h3>{game.title}</h3></div><span className="card-arrow"><ArrowUpRight size={18}/></span></div>
  </Link>;
}
