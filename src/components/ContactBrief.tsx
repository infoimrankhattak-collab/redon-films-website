"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { nav } from "@/lib/nav";

const kinds = ["Film & production", "Documentary", "Brand film or campaign", "Event", "Design & print", "Trainings", "Something else"];

type Brief = { name: string; email: string; org: string; kind: string; when: string; idea: string };

const toText = (b: Brief) =>
  [
    "Project brief for Redon Films",
    "",
    `Name: ${b.name || "-"}`,
    `Email: ${b.email || "-"}`,
    `Organisation: ${b.org || "-"}`,
    `What we have in mind: ${b.kind}`,
    `Ideal timeline: ${b.when || "Let's figure it out"}`,
    "",
    "The idea:",
    b.idea || "-",
  ].join("\n");

export default function ContactBrief() {
  const router = useRouter();
  const [brief, setBrief] = useState<Brief | null>(null);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const ready = useRef<HTMLDivElement>(null);

  const close = () => {
    if (nav.moved) router.back();
    else router.push("/");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { if (state === "sent" || state === "failed") ready.current?.focus(); }, [state]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) || "").trim();
    const b = { name: g("name"), email: g("email"), org: g("org"), kind: g("kind"), when: g("when"), idea: g("idea") };
    setBrief(b);
    setCopied(false);
    setState("sending");
    // Where the site has no mail server, the visitor gets the finished brief to send by email or WhatsApp.
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...b, website: g("website") }),
        signal: AbortSignal.timeout(25_000),
      });
      const reply = await res.json();
      setState(res.ok && reply.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  const text = brief ? toText(brief) : "";
  const subject = brief ? `Project brief${brief.org ? ` from ${brief.org}` : brief.name ? ` from ${brief.name}` : ""}` : "";
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  const wa = `${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;

  return (
    <div className="ct" role="dialog" aria-modal="true" aria-labelledby="ct-title" data-lenis-prevent>
      <div className="ct-top">
        <span className="label">Let&apos;s make something matter</span>
        <button type="button" className="ct-close" onClick={close}>Close <span aria-hidden="true">×</span></button>
      </div>

      <div className="ct-inner">
        <span className="label ct-kicker">Your story starts here</span>
        <h1 id="ct-title" className="ct-title">A good idea<br /><em>deserves a conversation.</em></h1>

        <div className="ct-pills">
          <a href={`mailto:${site.email}`}>Email the studio <span aria-hidden="true">↗</span></a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us <span aria-hidden="true">↗</span></a>
          <a href={tel}>{site.phone} <span aria-hidden="true">↗</span></a>
        </div>

        <p className="ct-lead">Prefer to put your thoughts on paper? Fill in the short brief below and it goes straight to our team.</p>

        {state !== "sent" && <form className="ct-form" onSubmit={submit}>
          <label><span>Your name</span><input name="name" required maxLength={120} autoComplete="name" placeholder="How should we address you?" /></label>
          <label><span>Email address</span><input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" /></label>
          <label><span>Organisation</span><input name="org" autoComplete="organization" placeholder="Your company or organisation" /></label>
          <label><span>What do you have in mind?</span>
            <select name="kind" defaultValue={kinds[0]}>{kinds.map((k) => <option key={k}>{k}</option>)}</select>
          </label>
          <label className="ct-wide"><span>Ideal timeline</span><input name="when" placeholder="A date, a month, or let's figure it out" /></label>
          <label className="ct-wide"><span>Tell us about your idea</span><textarea name="idea" required maxLength={5000} rows={5} placeholder="The story, the audience and what you want to achieve." /></label>
          <label className="ct-hp" aria-hidden="true"><span>Website</span><input name="website" tabIndex={-1} autoComplete="off" /></label>
          <button type="submit" className="ct-submit ct-wide" aria-disabled={state === "sending"}>{state === "sending" ? "Sending your brief" : "Send my brief"} <span aria-hidden="true">↗</span></button>
          <p className="ct-note ct-wide">We only use your details to reply to you.</p>
        </form>}

        {brief && state === "sent" && (
          <div ref={ready} tabIndex={-1} className="ct-ready" role="status">
            <span className="label ct-kicker">Brief sent</span>
            <p className="ct-thanks">Thank you, {brief.name}. <em>Your brief is with our team.</em></p>
            <p className="ct-lead">We will reply to {brief.email}. If it is urgent, call or WhatsApp us.</p>
          </div>
        )}

        {brief && state === "failed" && (
          <div ref={ready} tabIndex={-1} className="ct-ready" role="status">
            <span className="label ct-kicker">One more step</span>
            <p className="ct-lead">We couldn&apos;t send your brief from here. It is ready below, so please send it by email or WhatsApp.</p>
            <pre>{text}</pre>
            <div className="ct-pills">
              <a href={mailto}>Send by email <span aria-hidden="true">↗</span></a>
              <a href={wa} target="_blank" rel="noopener noreferrer">Send on WhatsApp <span aria-hidden="true">↗</span></a>
              <button type="button" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true))}>{copied ? "Copied" : "Copy brief"}</button>
            </div>
          </div>
        )}

        <p className="ct-foot label"><span>{site.address}</span><Link href="/" onClick={(e) => { e.preventDefault(); close(); }}>Back to the site</Link></p>
      </div>
    </div>
  );
}
