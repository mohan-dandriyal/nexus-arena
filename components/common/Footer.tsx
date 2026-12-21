import Image from "next/image";
import Link from "next/link";
import { ContactInfo, FooterData } from "@/types/template.type";
import Icon from "@/components/ui/Icon";
import Brand from "./Brand";
import { BackToTop } from "./FooterClient";

export default function Footer() {
  const { groups, description, copyright, backToTop, cta } = FooterData;
  return <footer className="site-footer nx-footer">
    <Image className="nx-footer-bg" src={`/art/${cta.image}.webp`} alt="" fill sizes="100vw" quality={92}/>
    <div className="shell">
      <div className="nx-footer-top">
        <div className="nx-footer-about">
          <Brand variant="footer"/>
          <p>{description}</p>
          <div className="nx-socials">{ContactInfo.socials.map(s =>
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><Icon name={s.icon} size={18}/></a>)}
          </div>
        </div>
        <div className="nx-footer-side">
          <div className="nx-footer-links">{groups.map(({title, links}) => <nav aria-label={title} key={title}>
            <h3>{title}</h3>
            {links.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>)}</div>
        </div>
      </div>
      <div className="nx-footer-end">
        <span>{copyright.text} {copyright.poweredByPrefix} <a href={copyright.poweredBy.href} target="_blank" rel="noreferrer">{copyright.poweredBy.label}</a></span>
        <BackToTop label={backToTop}/>
      </div>
    </div>
  </footer>;
}
