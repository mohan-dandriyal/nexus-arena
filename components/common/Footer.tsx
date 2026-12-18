import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactInfo, FooterData } from "@/types/template.type";
import Icon from "@/components/ui/Icon";
import Brand from "./Brand";
import { BackToTop } from "./FooterClient";

export default function Footer() {
  const { cta, ticker, description, groups, contactTitle, copyright, legalLabel, legalLinks, backToTop } = FooterData;
  return <footer className="site-footer">
    <section className="footer-cta shell" aria-labelledby="footer-cta-title">
      <Image src={`/art/${cta.image}.webp`} alt="" fill quality={92} sizes="(max-width: 1440px) 96vw, 1440px"/>
      <div className="footer-cta-copy">
        <span className="eyebrow eyebrow-line">{cta.kicker}</span>
        <h2 id="footer-cta-title">{cta.title} <em>{cta.accent}</em></h2>
        <p>{cta.description}</p>
      </div>
      <div className="footer-cta-actions">
        <Link href={cta.primary.href} className="button button-primary">{cta.primary.label} <ArrowUpRight size={17}/></Link>
        <Link href={cta.secondary.href} className="button button-glass">{cta.secondary.label}</Link>
      </div>
    </section>

    <div className="footer-marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map(copy => <div key={copy} className="marquee-group">
          {ticker.map(item => <span key={item}>{item}<i>✦</i></span>)}
        </div>)}
      </div>
    </div>

    <div className="shell">
      <div className="footer-grid">
        <div className="footer-about">
          <Brand variant="footer"/>
          <p>{description}</p>
          <div className="footer-social">
            {ContactInfo.socials.map(({ icon, label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon name={icon} size={17}/></a>)}
          </div>
        </div>
        {groups.map(({ title, links }) => <div key={title} className="footer-links">
          <h2>{title}</h2>
          {links.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
        </div>)}
        <div className="footer-contact">
          <h2>{contactTitle}</h2>
          <p><MapPin size={16}/> <span>{ContactInfo.addressLines.map((line, i) => <span key={line}>{i > 0 && <br/>}{line}</span>)}</span></p>
          <p><Clock3 size={16}/> {ContactInfo.openDaily}</p>
          <p><Phone size={16}/> {ContactInfo.phone}</p>
          <p><Mail size={16}/> {ContactInfo.email}</p>
        </div>
      </div>
      <div className="footer-end">
        <span>{copyright.text} {copyright.poweredByPrefix} <a className="powered-by" href={copyright.poweredBy.href} target="_blank" rel="noopener noreferrer">{copyright.poweredBy.label}</a></span>
        <nav aria-label={legalLabel}>{legalLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
        <BackToTop label={backToTop}/>
      </div>
    </div>
  </footer>;
}
