import Link from "next/link";
import { MoveUpRight } from "lucide-react";

export default function Brand({ variant = "header" }: { variant?: "header" | "footer" }) {
  return <Link className={`brand venue-brand venue-brand-${variant}`} href="/" aria-label="Nexus Arena home">
    <span className="venue-brand-mark"><MoveUpRight size={24} strokeWidth={3}/></span>
    <span>NEXUS <small>ARENA</small></span>
  </Link>;
}
