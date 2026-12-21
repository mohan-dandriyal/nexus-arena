import Image from "next/image";
import { Coffee, CupSoda, Pizza, Sandwich } from "lucide-react";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.CafeMenu;

const icons: Record<string, typeof Coffee> = { Coffee, CupSoda, Pizza, Sandwich };
const menu = content.menu.map(item => ({ ...item, icon: icons[item.icon] ?? Coffee }));

export default function CafeMenu() {
  return <section className="subsection cafe-menu" aria-labelledby="cafe-menu-title">
    <div className="cafe-menu-photo"><Image src={content.image} alt={content.alt} fill quality={92} sizes="(max-width: 860px) 94vw, 40vw"/></div>
    <div>
      <h2 id="cafe-menu-title">{content.title}</h2>
      <p className="cafe-menu-intro">{content.intro}</p>
      <div className="cafe-menu-grid">{menu.map(({ icon: Icon, title, items }) => <article key={title} className="info-card">
        <h3><Icon size={20}/> {title}</h3>
        <dl>{items.map(([name, price]) => <div key={name}><dt>{name}</dt><dd>{price}</dd></div>)}</dl>
      </article>)}</div>
    </div>
  </section>;
}
