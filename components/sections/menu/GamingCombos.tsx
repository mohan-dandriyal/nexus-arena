import Image from "next/image";
import { Check, Users } from "lucide-react";
import { CafeMenuData } from "@/types/template.type";
import { formatPrice } from "./price";

const { combos: content } = CafeMenuData;

export default function GamingCombos() {
  return <section className="cm-combos" id="combos" aria-labelledby="combos-title">
    <header className="cm-head">
      <h2 id="combos-title">{content.title}</h2>
      <p>{content.intro}</p>
    </header>
    <ul className="cm-combo-grid">{content.items.map((combo, index) => {
      const separate = combo.includes.reduce((total, { price }) => total + price, 0);
      return <li key={combo.id} className={`cm-combo ${index === 0 ? "is-feature" : ""}`} data-reveal>
        <div className="cm-photo">
          <Image src={`/menu/${combo.id}.webp`} alt={combo.alt} fill quality={92} sizes={index === 0 ? "(max-width: 860px) 94vw, 700px" : "(max-width: 860px) 94vw, 430px"}/>
          <span className="cm-save">{content.saveLabel} {formatPrice(separate - combo.price)}</span>
        </div>
        <div className="cm-combo-body">
          <p className="cm-serves"><Users size={16} aria-hidden="true"/>{combo.serves}</p>
          <h3>{combo.name}</h3>
          <p>{combo.description}</p>
          <ul aria-label={content.includesLabel}>{combo.includes.map(({ name }) => <li key={name}><Check size={16} aria-hidden="true"/>{name}</li>)}</ul>
          <p className="cm-combo-price"><strong>{formatPrice(combo.price)}</strong><span>{content.separateLabel} <s>{formatPrice(separate)}</s></span></p>
        </div>
      </li>;
    })}</ul>
  </section>;
}
