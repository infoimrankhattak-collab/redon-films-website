"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

// Option 2: a channel guide. Seven tabs across the top play through on their own,
// like flicking channels; hover or click a tab to stay on it.
export default function CapTabs() {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return;
    const t = setTimeout(() => setOn((n) => (n + 1) % verticals.length), 6000);
    return () => clearTimeout(t);
  }, [on, hold]);
  const v = verticals[on];
  return (
    <div className="ctab" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="ctab-tabs" role="tablist">
        {verticals.map((x, i) => (
          <button key={x.key} type="button" role="tab" aria-selected={on === i} className={on === i ? "is-on" : undefined} onClick={() => { setOn(i); setHold(true); }}>
            <b className="display">{x.key}</b><span>{x.short}</span>
            {on === i && <i key={`${on}-${hold}`} className={`ctab-bar${hold ? " is-held" : ""}`} />}
          </button>
        ))}
      </div>
      <div className="ctab-stage">
        <div className="ctab-art">
          {verticals.map((x, i) => <div key={x.key} className={`ctab-slide${on === i ? " is-on" : ""}`}><VerticalArt v={x} sizes="60vw" /></div>)}
          <span className="ctab-ch label">CH {String(on + 1).padStart(2, "0")} · {v.short}</span>
        </div>
        <div className="ctab-info" key={v.key}>
          <span className="label" style={{ color: "var(--red)" }}>Discipline {v.key}</span>
          <h3 className="display">{v.name}</h3>
          <p className="ctab-line">{v.line}</p>
          <p className="ctab-text">{v.text}</p>
          <ol>{v.services.map((s, n) => <li key={s}><span>{String(n + 1).padStart(2, "0")}</span>{s}</li>)}</ol>
          <Link href="/contact" className="underline-link">Start a brief →</Link>
        </div>
      </div>
    </div>
  );
}
