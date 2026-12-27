"use client";
import { useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

// Option 8: the contact sheet. Seven frames on a strip of film, like a photographer's
// proof sheet. Hover or tap a frame and a red grease-pencil circle marks it; its notes appear below.
export default function CapContact() {
  const [on, setOn] = useState(0);
  const v = verticals[on];
  return (
    <div className="cct">
      <div className="cct-sheet">
        <span className="cct-edge label" aria-hidden="true">REDON FILMS · MEDIA 360 · SAFETY FILM 400</span>
        <ul>
          {verticals.map((x, i) => (
            <li key={x.key} className={on === i ? "is-on" : undefined}>
              <button type="button" onClick={() => setOn(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} aria-pressed={on === i} aria-label={x.name}>
                <span className="cct-frame"><VerticalArt v={x} sizes="20vw" /></span>
                <span className="cct-no label">{i + 1}A · {x.short}</span>
                <svg className="cct-ring" viewBox="0 0 100 70" aria-hidden="true"><path d="M50 4C76 3 96 14 96 34c0 21-24 32-48 32C22 66 4 54 4 35 4 16 24 5 54 6" /></svg>
              </button>
            </li>
          ))}
        </ul>
        <span className="cct-edge label" aria-hidden="true">▸ 1 ▸ 2 ▸ 3 ▸ 4 ▸ 5 ▸ 6 ▸ 7</span>
      </div>
      <div className="cct-notes" key={v.key}>
        <div>
          <span className="label" style={{ color: "var(--red)" }}>Frame {on + 1}A · selected</span>
          <h3 className="display">{v.name}</h3>
          <p className="cct-line">{v.line}</p>
        </div>
        <p className="cct-text">{v.text}</p>
        <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </div>
  );
}
