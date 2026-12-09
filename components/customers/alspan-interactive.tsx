"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { CustomerMyndy } from "./customer-myndy";
import type { AlspanListing } from "@/lib/customers/alspan";
const alspanRoot = "/alspan-cinco";
const alspanAgentId = "agent_1792096291_-VoURnRmnE9UpY0ePFcqzQ";

export function AlspanMenu() {
  const [open, setOpen] = useState(false);
  return <div className="ac-mobile"><button type="button" aria-expanded={open} aria-controls="ac-mobile-links" onClick={() => setOpen(!open)}>{open ? "Close −" : "Menu +"}</button>{open && <nav id="ac-mobile-links" aria-label="Mobile navigation">{[["", "Home"], ["about", "About"], ["properties", "Properties"], ["approach", "Our approach"], ["faq", "FAQ"], ["contact", "Contact"]].map(([path, label]) => <Link key={path} href={`${alspanRoot}/${path}`} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}</div>;
}

export function AlspanPropertyExplorer({ listings }: { listings: AlspanListing[] }) {
  const [type, setType] = useState("All properties");
  const [status, setStatus] = useState("Any status");
  const visible = listings.filter(p => (type === "All properties" || p.type === type) && (status === "Any status" || p.status === status));
  return <div><div className="ac-filters"><label>Property type<select value={type} onChange={e => setType(e.target.value)}>{["All properties", "Single-family", "Two-to-four-family"].map(x => <option key={x}>{x}</option>)}</select></label><label>Status<select value={status} onChange={e => setStatus(e.target.value)}>{["Any status", "Available", "Under review", "Unavailable"].map(x => <option key={x}>{x}</option>)}</select></label><p role="status">{visible.length} verified listings</p></div>{visible.length ? <div className="ac-cards">{visible.map(p => <article key={p.reference}><Image {...p.photos[0]} alt={p.photos[0].alt} sizes="(max-width: 700px) 100vw, 33vw"/><p className="ac-kicker">{p.type} · {p.status}</p><h3>{p.title}</h3><p>{p.location}</p><Link href={`${alspanRoot}/properties/${p.reference}`}>View property →</Link></article>)}</div> : <div className="ac-empty"><span aria-hidden="true">⌂</span><h3>Good information comes first.</h3><p>{listings.length ? "No verified properties match these filters. Try another category or send an inquiry." : "We are not publishing unverified inventory. Tell us what you would like to know, and request current property information directly."}</p><Link className="ac-button" href={`${alspanRoot}/contact?category=property`}>Make a property inquiry <span aria-hidden="true">↗</span></Link></div>}</div>;
}

export function AlspanInquiryForm({ propertyReference = "", category = "General inquiry" }: { propertyReference?: string; category?: string }) {
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (pending || saved) return;
    setPending(true); setMessage("");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/leads/alspan-cinco", { method: "POST", body: data });
      const body: { ok?: boolean; saved?: boolean; message?: string } = await response.json();
      setSaved(Boolean(body.ok || body.saved));
      setMessage(body.message || "We could not confirm your inquiry. Please try again later.");
    } catch { setMessage("The connection was interrupted. Submission is not confirmed. Please check before sending again."); }
    finally { setPending(false); }
  }
  return <form className="ac-form" onSubmit={submit}><div className="ac-form-grid"><label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={200}/></label><label>Phone<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={40}/></label><label>Preferred contact<select name="preferredContactMethod"><option>Email</option><option>Phone</option><option>No preference</option></select></label><label>Inquiry category<select name="service" defaultValue={category}><option>General inquiry</option><option>Property inquiry</option><option>Investment / management</option></select></label><label>Property reference <span>(if known)</span><input name="propertyReference" defaultValue={propertyReference} maxLength={100}/></label></div><label>Your message<textarea name="message" required minLength={5} maxLength={2000} rows={5} placeholder="Tell us what you would like to know. Please do not include financial or identity documents."/></label><div hidden aria-hidden="true"><label>Leave blank<input name="botcheck" tabIndex={-1} autoComplete="off"/></label></div><label className="ac-consent"><input type="checkbox" name="consent" value="on" required/><span>I have read the <Link href={`${alspanRoot}/privacy`}>privacy notice</Link> and consent to processing my inquiry and contact details so ALSPAN-CINCO can respond.</span></label><button className="ac-button" disabled={pending || saved}>{pending ? "Submitting…" : saved ? "Inquiry recorded" : "Send inquiry"}<span aria-hidden="true">↗</span></button><p role="status" aria-live="polite">{message}</p></form>;
}

export function AlspanAssistant() {
  const [enabled, setEnabled] = useState(false);
  return <aside className="ac-assistant">{enabled ? <><CustomerMyndy agentId={alspanAgentId} accent="#006666" label="Alspan Cinco Property Assistant"/><button type="button" className="ac-assistant-close" onClick={() => setEnabled(false)}>Close AI assistant</button></> : <details><summary>Ask the property assistant <span aria-hidden="true">✧</span></summary><div><strong>Your AI guide</strong><p>Chat is processed by Myndy. Avoid sensitive information. Availability and pricing require human confirmation.</p><Link href={`${alspanRoot}/privacy`}>Read the privacy notice</Link><button type="button" onClick={() => setEnabled(true)}>Open AI chat</button></div></details>}</aside>;
}
