import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlayGuideData } from "@/types/template.type";
import type { PlayGuideKey } from "@/types/template.type";
import EditorialSection from "./EditorialSection";

export default function PlayGuide({ guide }: { guide: PlayGuideKey }) {
  const content = PlayGuideData[guide];
  return <EditorialSection className="subsection" art={content.art} alt={content.alt} kicker={content.kicker} title={content.title}>
    <p>{content.text}</p><Link className="button button-outline" href={content.href}>{content.action}<ArrowUpRight size={16}/></Link>
  </EditorialSection>;
}
