import Image from "next/image";
import { MapPin, Plus } from "lucide-react";
import { ContactInfo, FaqData, InnerContent } from "@/types/template.type";
import Icon from "@/components/ui/Icon";
import ContactForm from "./ContactForm";

const content = InnerContent.ContactSection;
const questions = FaqData.groups.flatMap(group => group.items).slice(0, content.faqCount);

export default function ContactSection() {
  const { address, phone, email, hours, socials } = ContactInfo;
  return <div className="ct-page">
    <section className="ct-hero" aria-labelledby="contact-title">
      <Image className="ct-hero-bg" src={`/art/${content.art}.webp`} alt="" fill preload quality={92} sizes="100vw"/>
      <div className="shell">
        <header className="ct-head">
          <h1 id="contact-title">{content.title} <span>{content.accent}</span></h1>
          <p>{content.description}</p>
        </header>
        <div className="ct-grid">
          <ContactForm/>
          <div className="ct-cards">
            <div className="ct-panel ct-card"><h2>{content.phone}</h2><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></div>
            <div className="ct-panel ct-card"><h2>{content.email}</h2><a href={`mailto:${email}`}>{email}</a></div>
            <div className="ct-panel ct-card"><h2>{content.social}</h2>
              <div className="nx-socials">{socials.map(({ icon, label, href }) =>
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon name={icon} size={17}/></a>)}</div>
            </div>
          </div>
          <div className="ct-panel ct-visit">
            <p><MapPin size={22}/><span><strong>{content.address}</strong>{address}</span></p>
            <dl>{hours.map(({ days, time }) => <div key={days}><dt>{days}</dt><dd>{time}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </section>

    <section className="shell ct-faq" aria-labelledby="contact-faq-title">
      <header className="ct-head">
        <h2 id="contact-faq-title">{content.faqTitle}</h2>
        <p>{content.faqIntro} <a href={`mailto:${email}`}>{email}</a>.</p>
      </header>
      <div className="ct-faq-list">{questions.map(({ question, answer }, index) =>
        <details key={question} name="contact-faq" open={index === 0}>
          <summary><h3>{question}</h3><Plus size={22} aria-hidden="true"/></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>
  </div>;
}
