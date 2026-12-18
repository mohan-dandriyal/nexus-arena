import { notFound } from "next/navigation";
import { events } from "@/types/template.type";
import { EventDetails } from "@/components/sections/esports/EsportsSections";

type Props = { params: Promise<{ slug: string }> };

export const ensureStatic = "navigation";
// Every slug is prebuilt, so the page may wait for params instead of streaming.
export const instant = false;

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const entry = events.find(item => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const { title, description } = await getEntry(params);
  return { title, description };
}

export default async function Page({ params }: Props) {
  const entry = await getEntry(params);
  return <div className="shell inner-page"><EventDetails event={entry}/></div>;
}
