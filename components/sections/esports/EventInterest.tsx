"use client";

import { useSyncExternalStore } from "react";
import { Bookmark } from "lucide-react";

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("nexus-event-saved", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("nexus-event-saved", update);
  };
}

export default function EventInterest({ slug, saveLabel, savedLabel }: { slug: string; saveLabel: string; savedLabel: string }) {
  const key = `nexus-event-${slug}`;
  const saved = useSyncExternalStore(subscribe, () => localStorage.getItem(key) === "yes", () => false);
  return <button className="button button-primary" type="button" aria-pressed={saved} onClick={() => {
    if (localStorage.getItem(key) === "yes") localStorage.removeItem(key);
    else localStorage.setItem(key, "yes");
    window.dispatchEvent(new Event("nexus-event-saved"));
  }}><Bookmark size={17} fill={saved ? "currentColor" : "none"}/>{saved ? savedLabel : saveLabel}</button>;
}
