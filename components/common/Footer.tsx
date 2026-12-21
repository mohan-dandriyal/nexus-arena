import Image from "next/image";
import Link from "next/link";
import { ContactInfo, FooterData } from "@/types/template.type";
import Icon from "@/components/ui/Icon";
import Brand from "./Brand";
import { BackToTop } from "./FooterClient";

export default function Footer() {
  const { groups, description, copyright, backToTop, cta, background } = FooterData;
  return <><section className="shell nx-footer-cta" aria-labelledby="footer-cta-title">
    <div className="nx-footer-cta-copy">
      <h2 id="footer-cta-title">{cta.title} <span>{cta.accent}</span></h2>
      <p>{cta.description}</p>
      <div>
        <Link className="button button-primary" href={cta.primary.href}>{cta.primary.label}</Link>
        <Link className="button button-outline" href={cta.secondary.href}>{cta.secondary.label}</Link>
      </div>
    </div>
    <div className="nx-footer-cta-photo"><Image src={`/art/${cta.image}.webp`} alt={cta.imageAlt} fill quality={92} sizes="(max-width: 860px) 94vw, 730px"/></div>
  </section>
  <footer className="site-footer nx-footer">
    <Image className="nx-footer-bg" src={`/art/${background}.webp`} alt="" fill sizes="100vw" quality={92}/>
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
  </footer></>;
}
