"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RotateCcw, Zap } from "lucide-react";
import { ArcadeData } from "@/types/template.type";

const storageKey = ArcadeData.storageKey;
const { messages } = ArcadeData;

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("nexus-reflex", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("nexus-reflex", update);
  };
}

export default function ArcadeSection() {
  const [phase, setPhase] = useState<"idle" | "waiting" | "ready" | "early" | "result">("idle");
  const [score, setScore] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const start = useRef(0);
  const best = useSyncExternalStore(subscribe, () => Number(localStorage.getItem(storageKey)) || 0, () => 0);

  useEffect(() => () => clearTimeout(timer.current), []);

  function play() {
    switch (phase) {
      case "waiting":
        clearTimeout(timer.current);
        setPhase("early");
        break;
      case "ready": {
        const reaction = Math.max(1, Math.round(performance.now() - start.current));
        setScore(reaction);
        if (!best || reaction < best) {
          localStorage.setItem(storageKey, String(reaction));
          window.dispatchEvent(new Event("nexus-reflex"));
        }
        setPhase("result");
        break;
      }
      default:
        setPhase("waiting");
        timer.current = setTimeout(() => {
          start.current = performance.now();
          setPhase("ready");
        }, 1200 + Math.random() * 2300);
    }
  }

  const message = { idle: messages.idle, waiting: messages.waiting, ready: messages.ready, early: messages.early, result: `${score} ${messages.resultSuffix}` }[phase];

  return <section className="subsection two-grid">
    <button type="button" className={`reflex-pad ${phase}`} onClick={play}><Zap size={48}/><span aria-live="polite">{message}</span></button>
    <div className="info-card"><h2>{ArcadeData.howTitle}</h2><p>{ArcadeData.howCopy}</p><p className="best-score">{ArcadeData.bestLabel} <strong>{best ? `${best} ms` : "—"}</strong></p><button type="button" className="button button-outline" disabled={!best} onClick={() => {
      localStorage.removeItem(storageKey);
      window.dispatchEvent(new Event("nexus-reflex"));
    }}><RotateCcw size={16}/> {ArcadeData.reset}</button></div>
  </section>;
}
