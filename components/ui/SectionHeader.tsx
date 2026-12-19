import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SectionHeader({ kicker, title, description, href, action }: { kicker?: string; title: string; description?: string; href?: string; action?: string }) {
  return <div className="section-heading">
    <div>{kicker && <div className="eyebrow eyebrow-line">{kicker}</div>}<h2>{title}</h2>{description && <p>{description}</p>}</div>
    {href && <Link href={href} className="button button-outline">{action}<ArrowUpRight size={16}/></Link>}
  </div>;
}
