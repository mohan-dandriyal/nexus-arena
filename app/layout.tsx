import type { Metadata } from "next";
import { Orbitron, Oxanium } from "next/font/google";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { SiteData, UiData } from "@/types/template.type";
import "./globals.css";
import "./motion.css";
import "./club.css";
import "./effects.css";
import "./gallery.css";
import "./testimonials.css";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });
const oxanium = Oxanium({ subsets: ["latin"], variable: "--font-oxanium" });

export const metadata: Metadata = {
  title: SiteData.title,
  description: SiteData.description,
  icons: { icon: SiteData.icon },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang={SiteData.lang} className={`${orbitron.variable} ${oxanium.variable}`} data-scroll-behavior="smooth"><body>
    <a className="skip-link" href="#main">{UiData.skipLink}</a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <ScrollReveal />
    <SmoothScroll />
  </body></html>;
}
