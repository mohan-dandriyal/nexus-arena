"use client";

import { useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, Clock3, Minus, Plus, UsersRound } from "lucide-react";
import { FormsData, JoinData, UiData } from "@/types/template.type";

const storageKey = "nexus-session-draft";
const updateEvent = "nexus-session-updated";
const t = FormsData.planner;
const stations = JoinData.stations;
const durations = t.durations;

type Session = { station: string; date: string; time: string; players: string; duration: string };

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(updateEvent, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(updateEvent, update);
  };
}

function Planner({ saved }: { saved: Session | null }) {
  const [station, setStation] = useState(saved?.station ?? stations[0].id);
  const [duration, setDuration] = useState(saved?.duration ?? t.defaultDuration);
  const [players, setPlayers] = useState(Number(saved?.players ?? 1));
  const [date, setDate] = useState(saved?.date ?? "");
  const [time, setTime] = useState(saved?.time ?? "");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const selected = stations.find(option => option.id === station) ?? stations[0];
  const hours = parseInt(duration, 10);
  const total = selected.rate * hours * (selected.perPlayer ? players : 1);

  function saveSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (new Date(`${date}T${time}`).getTime() < Date.now()) {
      setMessage({ ok: false, text: t.pastError });
      return;
    }
    const next: Session = { station, date, time, players: String(players), duration };
    localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(updateEvent));
    setMessage({ ok: true, text: t.success });
  }

  return <form className="planner" onSubmit={saveSession} aria-label={t.title}>
    <div className="planner-main">
      <fieldset className="planner-block">
        <legend><span>01</span> {t.steps[0]}</legend>
        <div className="station-options">{stations.map(option => <label key={option.id} className={`station-option ${station === option.id ? "is-selected" : ""}`}>
          <input type="radio" name="station" value={option.id} checked={station === option.id} onChange={() => setStation(option.id)}/>
          <span className="station-art"><Image src={`/art/${option.art}.webp`} alt="" fill quality={92} sizes="(max-width: 690px) 92vw, 320px"/></span>
          <span className="station-body">
            <strong>{option.title}</strong>
            <small>{option.copy}</small>
            <span className="station-meta"><b>${option.rate}</b> {option.unit} · {option.capacity}</span>
          </span>
          <span className="station-check"><Check size={16}/></span>
        </label>)}</div>
      </fieldset>

      <fieldset className="planner-block">
        <legend><span>02</span> {t.steps[1]}</legend>
        <div className="planner-fields">
          <label>{t.date}<input name="date" type="date" value={date} onChange={event => setDate(event.target.value)} required/></label>
          <label>{t.time}<input name="time" type="time" value={time} onChange={event => setTime(event.target.value)} required/></label>
        </div>
        <div className="segmented" role="radiogroup" aria-label={t.durationLabel}>
          {durations.map(option => <button key={option} type="button" role="radio" aria-checked={duration === option} onClick={() => setDuration(option)}>{option}</button>)}
        </div>
      </fieldset>

      <fieldset className="planner-block">
        <legend><span>03</span> {t.steps[2]}</legend>
        <div className="stepper">
          <button type="button" aria-label={t.removePlayer} onClick={() => setPlayers(value => Math.max(1, value - 1))} disabled={players <= 1}><Minus size={18}/></button>
          <output aria-live="polite"><strong>{players}</strong> {players === 1 ? t.player : t.players}</output>
          <button type="button" aria-label={t.addPlayer} onClick={() => setPlayers(value => Math.min(t.maxPlayers, value + 1))} disabled={players >= t.maxPlayers}><Plus size={18}/></button>
        </div>
      </fieldset>
    </div>

    <aside className="planner-summary">
      <div className="summary-art">
        <AnimatePresence initial={false}>
          <motion.div key={selected.art} className="summary-art-img" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .6 }}>
            <Image src={`/art/${selected.art}.webp`} alt="" fill quality={92} sizes="420px"/>
          </motion.div>
        </AnimatePresence>
        <span className="summary-tag">{selected.title}</span>
      </div>
      <div className="summary-body">
        <span className="eyebrow">{t.summaryKicker}</span>
        <ul>
          <li><CalendarDays size={16}/><span>{t.summaryDate}</span><b>{date || t.notSet}</b></li>
          <li><Clock3 size={16}/><span>{t.summaryTime}</span><b>{time || t.notSet} · {duration}</b></li>
          <li><UsersRound size={16}/><span>{t.summaryPlayers}</span><b>{players}</b></li>
        </ul>
        <div className="summary-total"><span>{t.totalLabel}</span><motion.strong key={total} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>${total}</motion.strong></div>
        <small>${selected.rate} {selected.unit} × {hours} {t.hourUnit}{selected.perPlayer ? ` × ${players}` : ""}. {UiData.demoPricing}</small>
        <button type="submit" className="button button-primary">{t.submit} <ArrowUpRight size={15}/></button>
        {message && <p className={`form-status ${message.ok ? "" : "is-error"}`} role="status">{message.ok && <Check size={17}/>} {message.text}</p>}
        {saved && <div className="reservation-summary"><strong>{t.savedTitle}</strong><span>{saved.station} · {saved.players} {saved.players === "1" ? t.player : t.players}</span><span>{saved.date} {t.at} {saved.time} · {saved.duration}</span></div>}
      </div>
    </aside>
  </form>;
}

export default function ReservationSection() {
  const draft = useSyncExternalStore(subscribe, () => localStorage.getItem(storageKey) ?? "", () => "");
  const session = draft ? JSON.parse(draft) as Session : null;

  return <section className="subsection" id="planner" aria-labelledby="planner-title">
    <div className="section-heading">
      <div><div className="eyebrow eyebrow-line"><CalendarDays size={15}/> {t.kicker}</div><h2 id="planner-title">{t.title}</h2><p>{t.description}</p></div>
    </div>
    <Planner key={draft} saved={session}/>
  </section>;
}
