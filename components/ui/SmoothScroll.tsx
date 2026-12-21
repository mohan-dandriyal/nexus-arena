"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let instance: Lenis | null = null;

/** Smoothly scroll to a position, falling back to native smooth scroll when Lenis is off. */
export function smoothScrollTo(target: number | string | HTMLElement) {
  if (instance) instance.scrollTo(target);
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
}

/** Hold the page still while a popup is open. */
export function lockScroll(locked: boolean) {
  if (locked) instance?.stop();
  else instance?.start();
}

/** Site-wide inertia scrolling. Skipped for visitors who prefer reduced motion. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), anchors: { offset: -20 }, autoRaf: true });
    instance = lenis;
    return () => { lenis.destroy(); instance = null; };
  }, []);

  // New page: start at the top instantly instead of gliding from the old position.
  useEffect(() => {
    if (!window.location.hash) instance?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
