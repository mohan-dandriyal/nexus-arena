import Link from "next/link";
import PageIntro from "@/components/sections/shared/PageIntro";
import { UiData } from "@/types/template.type";

export default function NotFound() {
  const { notFound } = UiData;
  return <div className="shell inner-page"><PageIntro title={notFound.title} description={notFound.description} label={notFound.label} art={notFound.art}/><div className="subsection"><Link className="button button-primary" href={notFound.action.href}>{notFound.action.label}</Link></div></div>;
}
