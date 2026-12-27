"use client";
import { useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

// Option 1: seven panels side by side. Hover (or tap) one and it opens wide,
// the others fold into slim strips with their letter and name.
export default function CapColumns() {
  const [on, setOn] = useState(0);
  return (
    <div className="ccol">
      {verticals.map((v, i) => (
        <div key={v.key} className={`ccol-p${on === i ? " is-on" : ""}`} onMouseEnter={() => setOn(i)}>
          <button type="button" className="ccol-hit" aria-expanded={on === i} aria-label={v.name} onClick={() => setOn(i)} />
          <div className="ccol-art"><VerticalArt v={v} sizes="60vw" /></div>
          <span className="ccol-k display">{v.key}</span>
          <span className="ccol-name display">{v.name}</span>
          <div className="ccol-body">
            <span className="label">{v.services.length} services</span>
            <h3 className="display">{v.name}</h3>
            <p className="ccol-line">{v.line}</p>
            <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  );
}
