"use client";

import { useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { Check, ShieldCheck, Trophy, Zap } from "lucide-react";
import { FormsData, gameGenres } from "@/types/template.type";

const t = FormsData.profile;
const genres = gameGenres;
const platforms = t.platforms;

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("nexus-profile", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("nexus-profile", update);
  };
}

type Profile = { handle?: string; genre?: string; platform?: string };

function ProfileForm({ saved }: { saved: Profile }) {
  const [handle, setHandle] = useState(saved.handle ?? "");
  const [genre, setGenre] = useState(saved.genre ?? genres[0]);
  const [platform, setPlatform] = useState(saved.platform ?? platforms[0]);
  const [status, setStatus] = useState("");

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = handle.trim();
    if (name.length < 3) {
      setStatus(t.tooShort);
      return;
    }
    localStorage.setItem("nexus-profile", JSON.stringify({ handle: name, genre, platform }));
    window.dispatchEvent(new Event("nexus-profile"));
    setStatus(`${t.savedPrefix} ${name}.`);
  }

  const shown = handle.trim() || t.card.fallbackHandle;

  return <div className="profile-layout">
    <form className="info-card profile-form" onSubmit={save}>
      <span className="eyebrow eyebrow-line">{t.kicker}</span>
      <h2>{t.title}</h2>
      <p>{t.description}</p>
      <label>{t.handle.label}<input name="handle" value={handle} onChange={event => setHandle(event.target.value)} required minLength={3} maxLength={24} autoComplete="nickname" placeholder={t.handle.placeholder}/></label>
      <label>{t.genreLabel}<select name="genre" value={genre} onChange={event => setGenre(event.target.value)}>{genres.map(option => <option key={option}>{option}</option>)}</select></label>
      <div className="chip-row" role="group" aria-label={t.platformLabel}>{platforms.map(option => <button key={option} type="button" className="filter-chip" aria-pressed={platform === option} onClick={() => setPlatform(option)}>{option}</button>)}</div>
      <button className="button button-primary" type="submit"><Zap size={17}/> {t.submit}</button>
      {status && <p className="form-status" role="status">{status.startsWith(t.savedPrefix) && <Check size={18}/>} {status}</p>}
    </form>
    <div className="player-card-wrap" aria-hidden="true">
      <div className="player-card">
        <div className="player-card-top"><span className="player-rank"><Trophy size={14}/> {t.card.rank}</span><span>{t.card.club}</span></div>
        <div className="player-avatar">{shown.slice(0, 2).toUpperCase()}</div>
        <strong className="player-name">@{shown}</strong>
        <div className="player-tags"><span>{genre}</span><span>{platform}</span></div>
        <div className="player-stats">{t.card.stats.map(stat => <div key={stat.label}><b>{stat.value}</b><small>{stat.label}</small></div>)}</div>
        <div className="player-card-foot"><ShieldCheck size={15}/> {t.card.memberSince}</div>
      </div>
    </div>
  </div>;
}

export default function JoinSection() {
  const store = useSyncExternalStore(subscribe, () => localStorage.getItem("nexus-profile") ?? "{}", () => "{}");
  const profile = JSON.parse(store) as Profile;
  return <section className="subsection" aria-label={t.title}><ProfileForm key={store} saved={profile}/></section>;
}
