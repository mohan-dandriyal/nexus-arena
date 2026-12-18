"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { FormsData } from "@/types/template.type";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const form = FormsData.contact;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    localStorage.setItem("nexus-contact-draft", JSON.stringify(values));
    event.currentTarget.reset();
    setSent(true);
  }

  return <form className="info-card contact-form" onSubmit={submit} data-reveal>
    <span className="eyebrow eyebrow-line">{form.kicker}</span>
    <h2>{form.title}</h2>
    <div className="form-row">
      <label>{form.name.label}<input name="name" required autoComplete="name" placeholder={form.name.placeholder}/></label>
      <label>{form.email.label}<input name="email" type="email" required autoComplete="email" placeholder={form.email.placeholder}/></label>
    </div>
    <label>{form.topic.label}<select name="topic" defaultValue={form.topic.options[0]}>{form.topic.options.map(option => <option key={option}>{option}</option>)}</select></label>
    <label>{form.message.label}<textarea name="message" required rows={5} placeholder={form.message.placeholder}/></label>
    <button className="button button-primary" type="submit">{form.submit} <Send size={16}/></button>
    {sent && <p className="form-status" role="status"><Check size={18}/> {form.success}</p>}
  </form>;
}
