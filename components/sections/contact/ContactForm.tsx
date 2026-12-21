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

  return <form className="ct-panel ct-form" onSubmit={submit} aria-label={form.title}>
    <input name="name" required autoComplete="name" aria-label={form.name.label} placeholder={form.name.placeholder}/>
    <input name="email" type="email" required autoComplete="email" aria-label={form.email.label} placeholder={form.email.placeholder}/>
    <input name="phone" type="tel" autoComplete="tel" aria-label={form.phone.label} placeholder={form.phone.placeholder}/>
    <input name="subject" required aria-label={form.subject.label} placeholder={form.subject.placeholder}/>
    <textarea name="message" required rows={7} aria-label={form.message.label} placeholder={form.message.placeholder}/>
    <button className="button button-primary" type="submit">{form.submit} <Send size={16}/></button>
    {sent && <p className="ct-status" role="status"><Check size={18}/> {form.success}</p>}
  </form>;
}
