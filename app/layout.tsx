import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SiteData, UiData } from "@/types/template.type";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: SiteData.title,
  description: SiteData.description,
  icons: { icon: SiteData.icon },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang={SiteData.lang}><body>
    <a className="skip-link" href="#main">{UiData.skipLink}</a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <ScrollReveal />
  </body></html>;
}
