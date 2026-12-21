import Image from "next/image";
import Link from "next/link";
import { SiteData } from "@/types/template.type";

const { homeHref, homeLabel, logo } = SiteData.brand;

export default function Brand({ variant = "header" }: { variant?: "header" | "footer" }) {
  return <Link className={`brand venue-brand venue-brand-${variant}`} href={homeHref} aria-label={homeLabel}>
    <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} className="venue-brand-image" quality={92} sizes={variant === "header" ? "(min-width: 1280px) 208px, 164px" : "196px"} preload={variant === "header"}/>
  </Link>;
}
