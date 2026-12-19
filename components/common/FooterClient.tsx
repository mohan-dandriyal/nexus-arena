"use client";

import { ArrowUp } from "lucide-react";
import { smoothScrollTo } from "@/components/ui/SmoothScroll";

export function BackToTop({ label }: { label: string }) {
  return <button type="button" className="back-to-top" onClick={() => smoothScrollTo(0)}>
    {label} <ArrowUp size={15}/>
  </button>;
}
