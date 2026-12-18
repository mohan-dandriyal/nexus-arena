import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactInfo, ContactPageData } from "@/types/template.type";
import EditorialSection from "../shared/EditorialSection";
import EditorialActions from "../shared/EditorialActions";
import Icon from "@/components/ui/Icon";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  const { cardsLabel, cards, panel, editorial } = ContactPageData;
  return <>
    <section className="subsection three-grid" aria-label={cardsLabel}>
      {cards.map(card => <div key={card.title} className="info-card"><Icon name={card.icon} size={24}/><h2>{card.title}</h2><p>{card.copy}</p><Link className="text-link" href={card.action.href}>{card.action.label} <ArrowUpRight size={16}/></Link></div>)}
    </section>

    <section className="subsection contact-layout" aria-label={panel.title}>
      <div className="contact-panel" data-reveal>
        <span className="eyebrow eyebrow-line">{panel.kicker}</span>
        <h2 className="inner-heading">{panel.title}</h2>
        <ul className="contact-list">
          <li><span><MapPin size={20}/></span><div><strong>{panel.addressLabel}</strong>{ContactInfo.address}</div></li>
          <li><span><Phone size={20}/></span><div><strong>{panel.phoneLabel}</strong>{ContactInfo.phone}</div></li>
          <li><span><Mail size={20}/></span><div><strong>{panel.emailLabel}</strong>{ContactInfo.email}</div></li>
        </ul>
        <div className="hours-table">
          <h3><Clock3 size={18}/> {panel.hoursTitle}</h3>
          <dl>{ContactInfo.hours.map(row => <div key={row.days}><dt>{row.days}</dt><dd>{row.time}</dd></div>)}</dl>
        </div>
        <div className="map-card" aria-hidden="true"><span className="map-pin"><MapPin size={22}/></span><span className="map-label">{panel.mapLabel}</span></div>
      </div>
      <ContactForm/>
    </section>

    <EditorialSection className="subsection" art={editorial.art} alt={editorial.alt} kicker={editorial.kicker} title={editorial.title}>
      <p>{editorial.copy}</p>
      <EditorialActions actions={editorial.actions}/>
    </EditorialSection>
  </>;
}
