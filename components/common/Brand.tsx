import Image from "next/image";
import Link from "next/link";
import { SiteData } from "@/types/template.type";

type BrandProps = {
  /** header: sized for the sticky nav bar. footer: a little larger. */
  variant?: "header" | "footer";
};

const sizes = { header: "190px", footer: "240px" };

export default function Brand({ variant = "header" }: BrandProps) {
  const { homeLabel, logo } = SiteData.brand;
  return <Link href="/" aria-label={homeLabel} className={`brand brand-${variant}`}>
    <Image
      src={logo.src}
      alt=""
      width={logo.width}
      height={logo.height}
      sizes={sizes[variant]}
      preload={variant === "header"}
      className="brand-logo"/>
  </Link>;
}
