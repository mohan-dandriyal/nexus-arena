import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactInfo } from "@/types/template.type";
import ContactForm from "./ContactForm";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.ContactSection;

const firstVisit = content.firstVisit;

export default function ContactSection() {
  const { address, phone, email, hours } = ContactInfo;
  return <>
    <section className="subsection three-grid" aria-label={content.checklist}>
      {firstVisit.map(([title, copy, href]) => <article key={title} className="info-card"><h3>{title}</h3><p>{copy}</p><Link className="text-link" href={href}>{content.learnMore} <ArrowUpRight size={16}/><span className="sr-only">: {title}</span></Link></article>)}
    </section>
    <section className="subsection contact-layout" aria-label={content.contactLabel}>
      <div className="info-card contact-details">
        <h2>{content.title}</h2>
        <ul className="nx-contact-list">
          <li><MapPin size={20}/><span>{address}</span></li>
          <li><Phone size={20}/><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></li>
          <li><Mail size={20}/><a href={`mailto:${email}`}>{email}</a></li>
        </ul>
        <h3><Clock3 size={20}/> {content.hours}</h3>
        <dl className="contact-hours">{hours.map(({ days, time }) => <div key={days}><dt>{days}</dt><dd>{time}</dd></div>)}</dl>
        <div className="flex flex-wrap gap-3"><Link className="button button-outline" href={content.packagesHref}>{content.packages}</Link><Link className="button button-outline" href={content.bookHref}>{content.book}</Link></div>
      </div>
      <ContactForm/>
    </section>
  </>;
}
