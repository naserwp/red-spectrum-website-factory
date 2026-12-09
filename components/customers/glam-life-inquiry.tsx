"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

export function GlamLifeInquiry() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");
  const inFlight = useRef(false);
  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || state === "success" || state === "saved") return;
    const fields = new FormData(event.currentTarget);
    inFlight.current = true;
    setState("sending");
    setMessage("");
    try {
      const response = await fetch("/api/leads/glam-life-studios", { method: "POST", body: fields, signal: AbortSignal.timeout(20000) });
      const result: unknown = await response.json();
      if (!result || typeof result !== "object" || !("message" in result) || typeof result.message !== "string") throw new Error("Invalid response");
      const accepted = response.ok && "ok" in result && result.ok === true;
      const saved = "saved" in result && result.saved === true;
      setState(accepted ? "success" : saved ? "saved" : "error");
      setMessage(result.message);
    } catch {
      setState("error");
      setMessage("We could not confirm your submission. Your details are still here. Please contact Nicole directly if you’re unsure whether it arrived.");
    } finally {
      inFlight.current = false;
    }
  }
  return <form className="gl-inquiry" onSubmit={submitInquiry} aria-busy={state === "sending"}>
    <p className="gl-kicker">LET’S FIND YOUR FIT</p><h2>Tell us about your business.</h2>
    <div className="gl-form-grid">
      <label>Your name <span>*</span><input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="First and last name" /></label>
      <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@yourbusiness.com" /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your best contact number" /></label>
      <label>I’m interested in<select name="service" defaultValue="Salon suite"><option>Salon suite</option><option>Office space</option><option>Commercial / storefront space</option><option>Help choosing a space</option><option>Beauty service appointment</option></select></label>
      <label className="gl-full">Preferred tour date <small>(optional)</small><input name="preferredDate" type="date" min={new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" })} /></label>
      <label className="gl-full">A little about your plans<textarea name="message" rows={4} maxLength={1800} placeholder="Tell us what you do, the space you need, and when you would like to move in." /></label>
    </div>
    <div hidden aria-hidden="true"><label>Leave this field empty<input name="botcheck" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="gl-consent"><input name="consent" type="checkbox" required /><span>I agree to be contacted about my inquiry and have read the <Link href="/glam-life-studios/privacy">privacy notice</Link>.</span></label>
    <p className="gl-form-note">Your message goes to Glam Life Studios. A requested tour date is confirmed only after you hear from Nicole.</p>
    <button className="gl-button" type="submit" disabled={state === "sending" || state === "success" || state === "saved"}>{state === "sending" ? "Sending…" : state === "success" ? "Inquiry received" : state === "saved" ? "Inquiry saved" : "Send my inquiry"}<span aria-hidden="true">↗</span></button>
    {message && <div className="gl-draft" role={state === "error" || state === "saved" ? "alert" : "status"} aria-live="polite"><p>{message}</p>{(state === "error" || state === "saved") && <p>Contact Nicole at <a href="tel:+12512289128">(251) 228-9128</a> or <a href="mailto:contact@glamlifestudios.co">contact@glamlifestudios.co</a>.</p>}</div>}
  </form>;
}
