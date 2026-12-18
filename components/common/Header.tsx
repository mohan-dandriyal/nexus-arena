"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, Clock3, MapPin, Menu, X } from "lucide-react";
import { ContactInfo, HeaderData } from "@/types/template.type";
import type { NavItem } from "@/types/template.type";
import Icon from "@/components/ui/Icon";
import Brand from "./Brand";

function isActive(pathname: string, item: NavItem) {
  const hrefs = [item.href, ...item.children.map(child => child.href)];
  return hrefs.some(href => pathname === href || (href !== "/" && pathname.startsWith(href + "/")));
}

export default function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: .3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return <>
    <div className="header-topbar">
      <div className="shell topbar-inner">
        <div className="topbar-info">
          <span><i className="live-dot"/> {ContactInfo.status}</span>
          <span><Clock3 size={14}/> {ContactInfo.hoursShort}</span>
          <span className="topbar-hide"><MapPin size={14}/> {ContactInfo.addressShort}</span>
        </div>
        <div className="topbar-social">
          <span className="topbar-hide">{HeaderData.promo}</span>
          {ContactInfo.socials.map(({ icon, label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon name={icon} size={14}/></a>)}
        </div>
      </div>
    </div>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Brand />
        <nav aria-label={HeaderData.navLabel} className="navigation">
          {HeaderData.nav.map(item => {
            const active = isActive(pathname, item);
            return <div key={item.title} className={`nav-item ${item.children.length ? "has-menu" : ""}`}>
              <Link href={item.href} aria-current={active ? "page" : undefined}>
                {item.title}{item.children.length > 0 && <ChevronDown size={14} className="nav-caret"/>}
                {active && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }}/>}
              </Link>
              {item.children.length > 0 && <div className="nav-menu">
                {item.children.map(child => <Link key={child.href} href={child.href} aria-current={pathname === child.href ? "page" : undefined}>
                  <strong>{child.title}</strong><small>{child.copy}</small><ArrowUpRight size={15}/>
                </Link>)}
              </div>}
            </div>;
          })}
        </nav>
        <div className="header-actions">
          <Link className="button button-primary header-join" href={HeaderData.cta.href}><span>{HeaderData.cta.label}</span><ArrowUpRight size={16}/></Link>
          <button className="icon-link menu-toggle" type="button" onClick={() => setOpenPath(open ? null : pathname)} aria-controls="mobile-nav" aria-expanded={open} aria-label={open ? HeaderData.closeMenu : HeaderData.openMenu}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      <motion.div className="scroll-progress" style={{ scaleX: progress }}/>
      <AnimatePresence>
        {open && <motion.nav id="mobile-nav" aria-label={HeaderData.mobileNavLabel} className="mobile-nav"
          initial={reduce ? false : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .3, ease: [.2, .7, .2, 1] }}>
          {HeaderData.nav.map((item, i) => <motion.div key={item.title} className="mobile-group" initial={reduce ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .04 * i + .08, duration: .35 }}>
            <Link href={item.href} onClick={() => setOpenPath(null)} aria-current={isActive(pathname, item) ? "page" : undefined}>{item.title}</Link>
            {item.children.length > 0 && <div className="mobile-sub">{item.children.map(child => <Link key={child.href} href={child.href} onClick={() => setOpenPath(null)}>{child.title}</Link>)}</div>}
          </motion.div>)}
          <Link className="button button-primary" href={HeaderData.cta.href} onClick={() => setOpenPath(null)}>{HeaderData.cta.label} <ArrowUpRight size={16}/></Link>
        </motion.nav>}
      </AnimatePresence>
    </header>
  </>;
}
