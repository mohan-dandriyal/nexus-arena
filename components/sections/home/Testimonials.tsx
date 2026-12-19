import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TestimonialData } from "@/types/template.type";
import PlayerStoryCarousel from "@/components/sections/testimonials/PlayerStoryCarousel";

export default function Testimonials() {
  const { title, description, action } = TestimonialData;
  return <section id="testimonials" className="shell cafe-section story-panel nx-stories" aria-labelledby="home-stories-title">
    <header className="story-heading">
      <h2 id="home-stories-title">{title}</h2>
      <p>{description}</p>
    </header>
    <PlayerStoryCarousel/>
    <Link className="button button-outline" href={action.href}>{action.label} <ArrowUpRight size={16}/></Link>
  </section>;
}
