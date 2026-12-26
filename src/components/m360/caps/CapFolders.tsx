"use client";
import { useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

// Option 7: the filing cabinet. Seven folders stacked with their tabs showing.
// Click a tab (or hover on desktop) and that folder slides up and opens.
export default function CapFolders() {
  const [on, setOn] = useState(0);
  return (
    <div className="cfo">
      {verticals.map((v, i) => (
        <div key={v.key} className={`cfo-f${on === i ? " is-on" : ""}`} style={{ zIndex: on === i ? 20 : i + 1, "--i": i } as React.CSSProperties}>
          <button type="button" className="cfo-tab" onClick={() => setOn(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} aria-expanded={on === i}>
            <b>{v.key}</b> {v.short}
          </button>
          <div className="cfo-body">
            <div className="cfo-txt">
              <span className="label">File {v.key} · {v.services.length} services</span>
              <h3 className="display">{v.name}</h3>
              <p className="cfo-line">{v.line}</p>
              <p className="cfo-text">{v.text}</p>
              <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div className="cfo-photo"><VerticalArt v={v} sizes="30vw" /><span className="cfo-clip" aria-hidden="true" /></div>
          </div>
        </div>
      ))}
    </div>
  );
}
