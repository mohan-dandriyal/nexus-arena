import Image from "next/image";
import { Coffee, CupSoda, Pizza, Sandwich } from "lucide-react";

const menu = [
  { icon: Coffee, title: "Coffee & tea", items: [["Flat white", "$4.50"], ["Iced latte", "$5"], ["Chai or matcha", "$4.80"]] },
  { icon: CupSoda, title: "Cold drinks", items: [["Energy drinks", "$3.50"], ["Fresh shakes", "$6"], ["Soft drinks", "$2.50"]] },
  { icon: Pizza, title: "Hot food", items: [["Stone-baked pizza", "$12"], ["Loaded fries", "$7"], ["Chicken wings (8)", "$9"]] },
  { icon: Sandwich, title: "Quick bites", items: [["Toasted wraps", "$7.50"], ["Nachos to share", "$8"], ["Cookies & brownies", "$3"]] },
];

export default function CafeMenu() {
  return <section className="subsection cafe-menu" aria-labelledby="cafe-menu-title">
    <div className="cafe-menu-photo"><Image src="/art/club-floor.webp" alt="The cafe lounge with players at their stations" fill quality={92} sizes="(max-width: 860px) 94vw, 40vw"/></div>
    <div>
      <h2 id="cafe-menu-title">Fuel up without leaving your seat</h2>
      <p className="cafe-menu-intro">Order from the cafe bar or your station and we’ll bring it over. Spill-proof lids come with every drink.</p>
      <div className="cafe-menu-grid">{menu.map(({ icon: Icon, title, items }) => <article key={title} className="info-card">
        <h3><Icon size={20}/> {title}</h3>
        <dl>{items.map(([name, price]) => <div key={name}><dt>{name}</dt><dd>{price}</dd></div>)}</dl>
      </article>)}</div>
    </div>
  </section>;
}
