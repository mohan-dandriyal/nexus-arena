"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { smoothScrollTo } from "@/components/ui/SmoothScroll";

export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  // Only offer the button once the visitor has scrolled down.
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <button type="button" className={`back-to-top ${visible ? "is-visible" : ""}`} aria-label={label} onClick={() => smoothScrollTo(0)}>
    <ArrowUp size={22} aria-hidden="true"/>
  </button>;
}
