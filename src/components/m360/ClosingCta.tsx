"use client";
import Link from "next/link";
import { useRef } from "react";
import { site, verticals } from "@/content/site";

// The closing invitation: a big red stage, one clear next step, and every way to reach us.
export default function ClosingCta() {
  const btn = useRef<HTMLAnchorElement>(null);

  // The main button leans towards the cursor.
  const move = (e: React.PointerEvent) => {
    const b = btn.current; if (!b || e.pointerType !== "mouse") return;
    const r = b.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(x, y) < 260) b.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    else b.style.transform = "";
  };

  const unit = <span>Start a project <i aria-hidden="true" /> Have a brief? <i aria-hidden="true" /> </span>;

  return (
    <section id="contact" className="cc" onPointerMove={move} onPointerLeave={() => { if (btn.current) btn.current.style.transform = ""; }} aria-labelledby="cc-h">
      <div className="cc-marquee" aria-hidden="true"><div>{unit}{unit}{unit}{unit}</div></div>
      <div className="cc-main">
        <div className="cc-copy">
          <span className="label">RF / 09 · One brief</span>
          <h2 id="cc-h" className="cc-h display">One partner.<br /><span>Every media solution.</span></h2>
          <p>Tell us what has to change and who needs to feel it. We&apos;ll come back with a plan across film, communications, design, print, digital, events and training: whatever the brief needs, and nothing it doesn&apos;t.</p>
        </div>
        <Link ref={btn} href="/contact" className="cc-btn" data-cursor="view">
          <span>Build<br />your brief</span>
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M14 50L50 14" /><path d="M22 14h28v28" /></svg>
        </Link>
      </div>
      <div className="cc-ways">
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><span className="label">WhatsApp</span><strong>Message us</strong></a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`}><span className="label">Call</span><strong>{site.phone}</strong></a>
        <a href={`mailto:${site.email}`}><span className="label">Email</span><strong>{site.email}</strong></a>
        <a href="https://maps.google.com/?q=F-11+Markaz+Islamabad" target="_blank" rel="noopener noreferrer"><span className="label">Visit</span><strong>{site.address}</strong></a>
      </div>
      <p className="cc-keys label">{verticals.map((v) => `${v.key} · ${v.short}`).join("   ")}</p>
    </section>
  );
}
