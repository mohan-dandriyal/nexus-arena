import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Action = { label: string; href: string; style: string };

export default function EditorialActions({ actions }: { actions: Action[] }) {
  return <div className="flex flex-wrap gap-3">{actions.map((action, i) => <Link key={action.href} className={`button ${action.style === "primary" ? "button-primary" : "button-outline"}`} href={action.href}>
    {action.label}{i === 0 && <ArrowUpRight size={16}/>}
  </Link>)}</div>;
}
