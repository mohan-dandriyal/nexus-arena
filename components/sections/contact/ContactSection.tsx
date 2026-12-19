import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactInfo } from "@/types/template.type";
import ContactForm from "./ContactForm";

const firstVisit = [
  ["Pick your station", "Grab a performance PC, a private console lounge for the group, or a sim racing rig.", "/about"],
  ["Book or walk in", "Walk-ins are welcome when seats are free. Book ahead for evenings, weekends and groups.", "/join"],
  ["Check the house rules", "Age rules, food at the desk, bringing your own gear and how payment works.", "/faq"],
] as const;

export default function ContactSection() {
  const { address, phone, email, hours } = ContactInfo;
  return <>
    <section className="subsection three-grid" aria-label="First visit checklist">
      {firstVisit.map(([title, copy, href]) => <article key={title} className="info-card"><h3>{title}</h3><p>{copy}</p><Link className="text-link" href={href}>Find out more <ArrowUpRight size={16}/><span className="sr-only">: {title}</span></Link></article>)}
    </section>
    <section className="subsection contact-layout" aria-label="Visit and contact the cafe">
      <div className="info-card contact-details">
        <h2>Find the cafe</h2>
        <ul className="nx-contact-list">
          <li><MapPin size={20}/><span>{address}</span></li>
          <li><Phone size={20}/><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></li>
          <li><Mail size={20}/><a href={`mailto:${email}`}>{email}</a></li>
        </ul>
        <h3><Clock3 size={20}/> Opening hours</h3>
        <dl className="contact-hours">{hours.map(({ days, time }) => <div key={days}><dt>{days}</dt><dd>{time}</dd></div>)}</dl>
        <div className="flex flex-wrap gap-3"><Link className="button button-outline" href="/private-events">Party packages</Link><Link className="button button-outline" href="/join">Book a station</Link></div>
      </div>
      <ContactForm/>
    </section>
  </>;
}
