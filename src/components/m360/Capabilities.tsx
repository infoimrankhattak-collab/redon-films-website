"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "./VerticalArt";

// Each discipline gets its own visual language over the picture.
function Fx({ slug }: { slug: string }) {
  switch (slug) {
    case "film":
      return <div className="cap-fx fx-film" aria-hidden="true"><i className="fx-bar t" /><i className="fx-bar b" /><span className="fx-rec label"><b />Rec · 00:00:12:04</span><span className="fx-ratio label">2.39 : 1</span></div>;
    case "communications":
      return <div className="cap-fx fx-comms" aria-hidden="true"><span className="fx-head display">Message received.</span><span className="fx-strip label">Campaign · PR · Public awareness · Advocacy · Behaviour change · Campaign · PR</span></div>;
    case "design":
      return <div className="cap-fx fx-design" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}<span className="fx-spec label">Grid 12 · Margin 24 · Barlow Condensed 800</span></div>;
    case "print":
      return (
        <div className="cap-fx fx-print" aria-hidden="true">
          <span className="fx-spec label">Heidelberg 4/C offset · In-house</span>
        </div>
      );
    case "events":
      return <div className="cap-fx fx-events" aria-hidden="true"><span className="fx-live label"><b />Live · Stage A</span></div>;
    case "training":
      return <div className="cap-fx fx-training" aria-hidden="true"><span className="fx-note">Workshop · Day 01</span></div>;
    default:
      return null;
  }
}

const brief: Record<string, string> = { Films: "film", Communications: "communications", Design: "design", Print: "print", Digital: "digital", Events: "event", Trainings: "training" };

const pressWhy = [
  ["Colour you approved", "Proofed and printed on the same floor."],
  ["Faster turnaround", "Changes reach the plate the same day."],
  ["Documents stay in-house", "Confidential material never leaves us."],
  ["Finishing on site", "Lamination, spot UV, binding, cutting."],
];

function Detail({ i }: { i: number }) {
  const v = verticals[i];
  return (
    <>
      <p className="cap-line">{v.line}</p>
      <p className="cap-text">{v.text}</p>
      <ul className="cap-list">{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
      {v.slug === "print" && (
        <ul className="cap-why">
          {pressWhy.map(([t, d], n) => <li key={t}><span className="cap-why-n display">0{n + 1}</span><strong>{t}</strong><span>{d}</span></li>)}
        </ul>
      )}
      <Link href="/contact" className="underline-link">Start a {brief[v.short] ?? v.short.toLowerCase()} brief →</Link>
    </>
  );
}

// The seven verticals as an index. Desktop: hover a row, the panel on the right follows.
// Mobile: rows open in place.
export default function Capabilities() {
  const [active, setActive] = useState(0);
  const rows = useRef<HTMLOListElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  // The panel matches the list's height, so the section ends with the last discipline.
  useEffect(() => {
    const ol = rows.current, g = grid.current;
    if (!ol || !g) return;
    const ro = new ResizeObserver(() => g.style.setProperty("--cap-h", `${ol.offsetHeight}px`));
    ro.observe(ol);
    return () => ro.disconnect();
  }, []);
  return (
    <section id="capabilities" className="section cap" aria-labelledby="cap-h">
      <div className="cap-head">
        <span className="label" style={{ color: "var(--red)" }}>RF / 02 · What we do</span>
        <h2 id="cap-h" className="h2" data-reveal>Seven disciplines.<br /><em>Each a full service.</em></h2>
        <p className="cap-intro">Pick one, or combine them. Open any discipline to see exactly what it covers.</p>
      </div>
      <div ref={grid} className="cap-grid">
        <ol ref={rows} className="cap-rows">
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
          <div className="cap-visual" data-img-reveal>
            {verticals.map((v, i) => (
              <div key={v.key} className={`cap-slide${i === active ? " is-on" : ""}`}><VerticalArt v={v} sizes="40vw" /><Fx slug={v.slug} /></div>
            ))}
            <span className="cap-badge display">{verticals[active].key}</span>
          </div>
          <Detail i={active} />
        </aside>
      </div>
    </section>
  );
}
