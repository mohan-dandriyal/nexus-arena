import { getPage } from "@/types/template.type";
import type { PageKey } from "@/types/template.type";
import PageIntro from "./PageIntro";

export default function PageBanner({ page }: { page: PageKey }) {
  const { banner } = getPage(page);
  return <PageIntro label={banner.label} title={banner.title} description={banner.description} art={banner.art}/>;
}
