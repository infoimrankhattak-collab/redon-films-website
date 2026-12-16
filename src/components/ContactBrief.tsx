"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const kinds = ["Film & production", "Documentary", "Brand film or campaign", "Event", "Design & print", "Training", "Something else"];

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
  const ready = useRef<HTMLDivElement>(null);

  const close = () => {
    const sameSite = document.referrer.startsWith(location.origin);
    if (sameSite && history.length > 1) router.back();
    else router.push("/");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { if (brief) ready.current?.focus(); }, [brief]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) || "").trim();
    setBrief({ name: g("name"), email: g("email"), org: g("org"), kind: g("kind"), when: g("when"), idea: g("idea") });
    setCopied(false);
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

        <p className="ct-lead">Prefer to put your thoughts on paper? Build a short brief below, then share it with our team by email or WhatsApp.</p>

        <form className="ct-form" onSubmit={submit}>
          <label><span>Your name</span><input name="name" autoComplete="name" placeholder="How should we address you?" /></label>
          <label><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" /></label>
          <label><span>Organisation</span><input name="org" autoComplete="organization" placeholder="Your company or organisation" /></label>
          <label><span>What do you have in mind?</span>
            <select name="kind" defaultValue={kinds[0]}>{kinds.map((k) => <option key={k}>{k}</option>)}</select>
          </label>
          <label className="ct-wide"><span>Ideal timeline</span><input name="when" placeholder="A date, a month, or let's figure it out" /></label>
          <label className="ct-wide"><span>Tell us about your idea</span><textarea name="idea" rows={5} placeholder="The story, the audience and what you want to achieve." /></label>
          <button type="submit" className="ct-submit ct-wide">Prepare my brief <span aria-hidden="true">↗</span></button>
          <p className="ct-note ct-wide">This creates a brief on your device. Nothing is sent automatically.</p>
        </form>

        {brief && (
          <div ref={ready} tabIndex={-1} className="ct-ready" aria-live="polite">
            <span className="label ct-kicker">Your brief is ready</span>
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
