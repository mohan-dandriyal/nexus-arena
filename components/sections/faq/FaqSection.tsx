import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FaqData } from "@/types/template.type";

export default function FaqSection({ preview = false }: { preview?: boolean }) {
  const { groups: allGroups, preview: previewText, full, aside } = FaqData;
  const groups = preview ? allGroups.slice(0, 1) : allGroups;
  const heading = preview ? previewText : full;
  const headingId = preview ? "home-faq-title" : "faq-topics-title";

  return <section id={preview ? "faq" : "faq-topics"} className={`${preview ? "shell cafe-section" : "subsection"} help-layout`} aria-labelledby={headingId}>
    <div className="help-questions">
      <div className="eyebrow eyebrow-line">{heading.kicker}</div>
      <h2 id={headingId}>{heading.title}</h2>
      <div className="faq-groups">
        {groups.map(group => <div key={group.id}>
          {!preview && <h3>{group.title}</h3>}
          <div className="faq-list">
            {group.items.map(({ question, answer }, index) => <details
              key={question}
              name={`${preview ? "home" : "page"}-faq-${group.id}`}
              open={group.id === allGroups[0].id && index === 0}
            >
              <summary><span>{question}</span><ChevronDown size={18} aria-hidden="true"/></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </div>)}
      </div>
      {preview && <Link href={previewText.action.href} className="button button-outline">{previewText.action.label} <ArrowUpRight size={16}/></Link>}
    </div>
    <aside className="help-image">
      <Image src={`/art/${aside.art}.webp`} alt={aside.alt} fill quality={92} sizes="(max-width: 740px) 730px, 1010px"/>
      <div className="help-image-copy">
        <span className="eyebrow">{aside.kicker}</span>
        <h3>{aside.title}</h3>
        <Link href={aside.action.href} className="button button-primary">{aside.action.label} <ArrowUpRight size={16}/></Link>
      </div>
    </aside>
  </section>;
}
