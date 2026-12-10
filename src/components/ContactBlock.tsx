import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, LoaderCircle, X } from "lucide-react";
import { siteLinks } from "@/data/projects";

export function ContactBlock() {
  const [messageOpen, setMessageOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const form = event.currentTarget;
    try {
      const response = await fetch("https://formsubmit.co/ajax/iamjasanyakay@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok || result.success === "false") throw new Error("Message could not be sent. Please try again.");
      setSent(true);
      form.reset();
    } catch {
      setError("Something went wrong. Please try again, or email me at iamjasanyakay@gmail.com.");
    } finally {
      setSending(false);
    }
  }

  function openMessage() {
    setMessageOpen(value => !value);
    if (!messageOpen) {
      window.setTimeout(() => document.getElementById("contact-message-form")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    }
  }

  return <section id="contact" className="premium-contact" aria-labelledby="contact-heading" tabIndex={-1}>
    <div className="contact-intro">
      <div className="contact-copy">
        <p className="eyebrow">A good place to begin</p>
        <h2 id="contact-heading">Something worth<br /><em>thinking about?</em></h2>
        <p className="contact-intro-copy">I’d love to hear about it. Open to thoughtful conversations<br className="hidden sm:block" /> about product, systems, and what comes next.</p>
      </div>
      <button type="button" onClick={openMessage} className="contact-circle" aria-label={messageOpen ? "Close message form" : "Write Kay a message"} aria-expanded={messageOpen} aria-controls="contact-message-form">
        {messageOpen ? <X size={26} strokeWidth={1} aria-hidden="true" /> : <ArrowUpRight size={31} strokeWidth={1} aria-hidden="true" />}
      </button>
    </div>

    {messageOpen && <div className="contact-message-panel" id="contact-message-form">
      <div className="contact-panel-heading">
        <div><p className="eyebrow">A note, in your own words</p><h3>Start a conversation.</h3></div>
        <button type="button" className="contact-close" onClick={() => setMessageOpen(false)} aria-label="Close message form"><X size={18} /></button>
      </div>
      {sent ? <div className="contact-success" role="status"><Check size={18} /> Thanks for reaching out. Your message has been sent.</div> : <form className="contact-form" onSubmit={handleSubmit}>
        <input type="hidden" name="_subject" value="A new note from kayjasanya.com" />
        <input type="hidden" name="_template" value="table" />
        <input type="text" name="_honey" className="contact-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label>Your name<input name="name" autoComplete="name" placeholder="Name" required /></label>
        <label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label className="contact-message-field">What would you like to talk about?<textarea name="message" rows={4} placeholder="Write your message…" required /></label>
        {error && <p className="contact-error" role="alert">{error}</p>}
        <div className="contact-form-actions"><span>Your message will go straight to Kay’s inbox.</span><button type="submit" disabled={sending}>{sending ? <><LoaderCircle size={15} className="animate-spin" /> Sending…</> : <>Send message <ArrowUpRight size={15} /></>}</button></div>
      </form>}
    </div>}

    <div className="contact-booking" aria-labelledby="contact-booking-heading">
      <div className="contact-booking-heading">
        <div><p className="eyebrow">Or choose a time</p><h3 id="contact-booking-heading">Make room for a conversation.</h3></div>
        <span>30 minutes <i /> Introductory call</span>
      </div>
      <div className="contact-calendar-frame">
        <iframe
          title="Choose a time to meet with Kay"
          src="https://calendly.com/jaskay?hide_event_type_details=1&hide_gdpr_banner=1&background_color=101725&text_color=f2f0f4&primary_color=a9c2f3"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <p className="contact-booking-note">Times are shown in your local time zone. Select a date and time to book.</p>
    </div>

    <div className="contact-inline-links"><a href={`mailto:${siteLinks.email}`} className="text-link contact-email">{siteLinks.email}<ArrowUpRight size={14} aria-hidden="true" /></a><a href={siteLinks.linkedin} className="text-link" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a><Link to="/resume" className="text-link">Résumé <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
  </section>;
}
