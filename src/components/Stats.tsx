"use client";
import { useEffect, useRef } from "react";
import type { Stat } from "@/content/site";

// Counts each number up from zero when the section scrolls into view.
function Num({ value, className }: { value: string | null; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !value) return;
    const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(m[2].replace(/,/g, ""));
    const fmt = (n: number) => m[1] + Math.round(n).toLocaleString("en-US") + m[3];
    el.textContent = fmt(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className={`${className}${value ? "" : " is-todo"}`}>{value ?? "—"}</span>;
}

export default function Stats({ lead, cards, row }: { lead: Stat; cards: Stat[]; row: Stat[] }) {
  return (
    <section className="stats" aria-labelledby="stats-h">
      <div className="stats-head">
        <h2 id="stats-h" className="display stats-title">Twenty years<br />in <span>numbers.</span></h2>
        <p>Every number here is a story someone felt: a village on screen, a stage lit up, a page that made the point.</p>
      </div>
      <div className="stats-grid">
        <div className="stats-lead">
          <span className="label">Since the start</span>
          <div>
            <Num value={lead.value} className="display stats-big" />
            <span className="stats-lead-label">{lead.label}</span>
            {lead.note && <span className="stats-lead-note">{lead.note}</span>}
          </div>
        </div>
        {cards.map((c) => (
          <div key={c.label} className="stats-card">
            {c.note && <span className="stats-kicker">{c.note}</span>}
            <Num value={c.value} className="display stats-mid" />
            <span className="stats-card-label">{c.label}</span>
          </div>
        ))}
      </div>
      <ul className="stats-row">
        {row.map((r) => (
          <li key={r.label}><Num value={r.value} className="display stats-small" /><span>{r.label}</span></li>
        ))}
      </ul>
    </section>
  );
}
