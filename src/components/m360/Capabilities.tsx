"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { verticals, type Vertical } from "@/content/site";
import { DISCIPLINE } from "@/lib/sections";
import VerticalArt from "./VerticalArt";

// Project photographs for the preview, where we have one that fits the discipline better
// than the default picture. Everything here is our own work.
const photo: Record<string, { src: string; alt: string; pos?: string }> = {
  print: { src: "/images/work/apt/delegate-lanyards.jpg", alt: "Printed delegate passes for the APT Symposium 2026", pos: "50% 60%" },
  events: { src: "/images/work/apt/arch-corridor.jpg", alt: "The lit arch corridor we built for the APT Symposium 2026" },
};

// A small note on the picture, for disciplines with something worth pointing out.
const note: Record<string, string> = {
  print: "In-house · Heidelberg 4-colour offset",
  events: "APT Symposium 2026 · Serena Hotel",
  film: "Internet Society · Connecting Pakistan",
  design: "PTA Annual Report",
};

const pad = (n: number) => String(n).padStart(2, "0");
const total = verticals.reduce((n, v) => n + v.services.length, 0);

function Media({ v, sizes }: { v: Vertical; sizes: string }) {
  const p = photo[v.slug];
  if (p) return <Image src={p.src} alt={p.alt} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: p.pos ?? "50% 50%" }} />;
  return <VerticalArt v={v} sizes={sizes} />;
}

// The text half of the preview. Used in the desktop panel and inline on phones.
function Body({ v }: { v: Vertical }) {
  return (
    <div className="sv-body">
      <span className="sv-eyebrow">Discipline {v.key} <i aria-hidden="true" /> {pad(v.services.length)} services</span>
      <h3 className="sv-title">{v.name}</h3>
      <p className="sv-desc">{v.text}</p>
      <ul className="sv-tags" aria-label={`${v.short} services`}>
        {v.services.map((s, n) => <li key={s} style={{ "--d": `${n * 35}ms` } as React.CSSProperties}>{s}</li>)}
      </ul>
      <div className="sv-cta">
        <Link href="/contact" className="sv-btn">Discuss your project <span aria-hidden="true">→</span></Link>
        <Link href="/work" className="sv-more">See the work</Link>
      </div>
    </div>
  );
}

// RF / 02 · What we do. Seven disciplines as a vertical tab list on the left and a
// picture-led preview on the right. On phones each row opens in place.
export default function Capabilities() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const nav = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const v = verticals[active];

  // The preview is as tall as the list, so the section ends with the last discipline.
  useEffect(() => {
    const n = nav.current, g = grid.current;
    if (!n || !g) return;
    const ro = new ResizeObserver(() => g.style.setProperty("--sv-h", `${n.offsetHeight}px`));
    ro.observe(n);
    return () => ro.disconnect();
  }, []);

  // A link to one discipline, such as "In-house print" in the menu, opens it.
  useEffect(() => {
    const open = (e: Event) => {
      const i = verticals.findIndex((x) => x.slug === (e as CustomEvent<string>).detail);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(DISCIPLINE, open);
    return () => window.removeEventListener(DISCIPLINE, open);
  }, []);

  // Arrow keys move between disciplines, as in any tab list.
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = verticals.length - 1;
    const to = e.key === "ArrowDown" ? (i === last ? 0 : i + 1) : e.key === "ArrowUp" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <section id="capabilities" className="section sv" aria-labelledby="sv-h">
      <header className="sv-head">
        <div className="sv-head-main">
          <span className="sv-kicker">RF / 02 <i aria-hidden="true" /> What we do</span>
          <h2 id="sv-h" className="sv-h2" data-reveal>Seven disciplines.<br /><em>Each a full service.</em></h2>
        </div>
        <div className="sv-head-side">
          <p>One partner from the first brief to the finished piece. Pick a single discipline or combine them; the same team carries the idea through film, print, screen and stage.</p>
          <dl className="sv-stats">
            <div><dt>Disciplines</dt><dd>07</dd></div>
            <div><dt>Services</dt><dd>{total}</dd></div>
            <div><dt>Roof</dt><dd>01</dd></div>
          </dl>
        </div>
      </header>

      <div ref={grid} className="sv-grid">
        <div ref={nav} className="sv-nav" role="tablist" aria-orientation="vertical" aria-label="Disciplines">
          {verticals.map((x, i) => {
            const on = i === active;
            return (
              <div key={x.key} id={`v-${x.slug}`} className={`sv-item${on ? " is-on" : ""}`}>
                <button
                  ref={(el) => { tabs.current[i] = el; }}
                  type="button" role="tab" id={`sv-tab-${x.slug}`}
                  aria-selected={on} aria-controls="sv-panel" tabIndex={on ? 0 : -1}
                  className="sv-row"
                  onClick={() => setActive(i)}
                  // Only when the mouse itself moves, not when the page scrolls underneath it.
                  onPointerMove={(e) => { if (!on && e.pointerType === "mouse" && (e.movementX || e.movementY)) setActive(i); }}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="sv-k">{x.key}</span>
                  <span className="sv-name">
                    <span className="sv-name-t">{x.name}</span>
                    <span className="sv-name-l">{x.line}</span>
                  </span>
                  <span className="sv-n">{pad(x.services.length)}</span>
                  <span className="sv-arrow" aria-hidden="true">→</span>
                </button>
                <div className="sv-inline" hidden={!on}>
                  <div className="sv-inline-media"><Media v={x} sizes="100vw" /></div>
                  <Body v={x} />
                </div>
              </div>
            );
          })}
        </div>

        <article className="sv-panel" id="sv-panel" role="tabpanel" aria-labelledby={`sv-tab-${v.slug}`}>
          <div className="sv-media">
            {verticals.map((x, i) => (
              <div key={x.key} className={`sv-slide${i === active ? " is-on" : ""}`} aria-hidden={i !== active}>
                <Media v={x} sizes="(max-width: 1200px) 55vw, 760px" />
              </div>
            ))}
            <span className="sv-media-k" key={`k-${v.key}`} aria-hidden="true">{v.key}<small>/07</small></span>
            {note[v.slug] && <span className="sv-media-note" key={`n-${v.key}`}>{note[v.slug]}</span>}
          </div>
          <div className="sv-panel-body" key={v.key}><Body v={v} /></div>
        </article>
      </div>
    </section>
  );
}
