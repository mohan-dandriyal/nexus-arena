import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GamesData } from "@/types/template.type";
import type { Game } from "@/types/template.type";
import EditorialSection from "../shared/EditorialSection";

export default function SessionGuide({ game }: { game: Game }) {
  const { sessionGuide } = GamesData.labels;
  return <EditorialSection className="subsection" art={sessionGuide.art} alt={sessionGuide.alt} kicker={sessionGuide.kicker} title={sessionGuide.title}>
    <p>{game.sessionTip}</p><Link className="button button-outline" href={sessionGuide.action.href}>{sessionGuide.action.label} <ArrowUpRight size={16}/></Link>
  </EditorialSection>;
}
