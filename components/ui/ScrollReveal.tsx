"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Elements that fade/slide in as they scroll into view. Keep in sync with the `.reveal-on` rules in motion.css. */
export const revealSelector = [
  "[data-reveal]", ".section-heading", ".experience-card", ".game-card", ".info-card", ".editorial-section",
  ".cafe-event", ".event-queue", ".story-panel", ".faq-list details", ".help-image", ".stat-item", ".service-card",
  ".price-card", ".gallery-item", ".why-item", ".step-card", ".page-intro", ".table-wrap", ".inner-heading",
  ".about-media", ".about-copy", ".footer-cta", ".footer-grid > div", ".cafe-visit-inner > div", ".station-option",
].join(",");

const isHydrated = (el: Element) => Object.keys(el).some(key => key.startsWith("__reactFiber$"));

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bound = new WeakSet<Element>();
    let frame = 0;
    let timer = 0;
    let retry = 0;
    let retries = 0;
    let mutations: MutationObserver | null = null;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const scan = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let pending = false;
        document.querySelectorAll(revealSelector).forEach(el => {
          if (bound.has(el)) return;
          // Leave elements React has not hydrated yet; touching their classes causes a hydration mismatch.
          if (!isHydrated(el) && retries < 40) { pending = true; return; }
          bound.add(el);
          observer.observe(el);
        });
        if (pending && retries < 40) { retries++; retry = window.setTimeout(scan, 150); }
      });
    };

    // Start only after hydration has finished, so React never sees DOM it did not render.
    const start = () => {
      timer = window.setTimeout(() => {
        document.documentElement.classList.add("reveal-on");
        scan();
        mutations = new MutationObserver(scan);
        mutations.observe(document.body, { childList: true, subtree: true });
      }, 60);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
      window.clearTimeout(retry);
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations?.disconnect();
    };
  }, [pathname]);

  return null;
}
