"use client";
import Link from "next/link";
import { useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "./VerticalArt";

function Detail({ i }: { i: number }) {
  const v = verticals[i];
  return (
    <>
      <p className="cap-line">{v.line}</p>
      <p className="cap-text">{v.text}</p>
      <ul className="cap-list">{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
      <Link href="/contact" className="underline-link">Start a {v.short.toLowerCase()} brief →</Link>
    </>
  );
}

// The seven verticals as an index. Desktop: hover a row, the panel on the right follows.
// Mobile: rows open in place.
export default function Capabilities() {
  const [active, setActive] = useState(0);
  return (
    <section id="capabilities" className="section cap" aria-labelledby="cap-h">
      <div className="cap-head">
        <span className="label" style={{ color: "var(--red)" }}>RF / 02 · What we do</span>
        <h2 id="cap-h" className="h2" data-reveal>Seven disciplines.<br /><em>One roof.</em></h2>
        <p className="cap-intro">Each one is a full service on its own. Together they cover every media need, from the first strategy note to the last printed page.</p>
      </div>
      <div className="cap-grid">
        <ol className="cap-rows">
          {verticals.map((v, i) => (
            <li key={v.key} id={`v-${v.slug}`} className={i === active ? "is-on" : undefined}>
              <button type="button" className="cap-row" aria-expanded={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
                <span className="cap-k">{v.key}</span>
                <span className="cap-name display">{v.name}</span>
                <span className="cap-count label">{v.services.length} services</span>
              </button>
              <div className="cap-inline"><Detail i={i} /></div>
            </li>
          ))}
        </ol>
        <aside className="cap-panel" aria-live="polite">
          <div className="cap-visual">
            {verticals.map((v, i) => (
              <div key={v.key} className={`cap-slide${i === active ? " is-on" : ""}`}><VerticalArt v={v} sizes="40vw" /></div>
            ))}
            <span className="cap-badge display">{verticals[active].key}</span>
          </div>
          <Detail i={active} />
        </aside>
      </div>
    </section>
  );
}
