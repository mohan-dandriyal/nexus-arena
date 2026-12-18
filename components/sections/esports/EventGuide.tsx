import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EventsData } from "@/types/template.type";
import type { Event } from "@/types/template.type";
import EditorialSection from "../shared/EditorialSection";

export default function EventGuide({ event }: { event: Event }) {
  const { guide } = EventsData.labels;
  return <EditorialSection className="subsection" art={guide.art} alt={guide.alt} kicker={guide.kicker} title={guide.title}>
    <p>{event.prep}</p><Link href={guide.action.href} className="button button-outline">{guide.action.label} <ArrowUpRight size={16}/></Link>
  </EditorialSection>;
}
