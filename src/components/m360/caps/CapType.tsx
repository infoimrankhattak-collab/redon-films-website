"use client";
import { useRef, useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

// Option 5: big type. The seven names, huge, one per line. Hover a name and it turns red,
// its picture floats beside the cursor and its services slide out underneath.
export default function CapType() {
  const [on, setOn] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const b = box.current?.getBoundingClientRect();
    if (!b || !pic.current) return;
    pic.current.style.transform = `translate(${e.clientX - b.left + 30}px, ${e.clientY - b.top - 120}px)`;
  };
  return (
    <div ref={box} className="cty" onPointerMove={move} onPointerLeave={() => setOn(null)}>
      <ol>
        {verticals.map((v, i) => (
          <li key={v.key} className={on === i ? "is-on" : on !== null ? "is-dim" : undefined} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}>
            <button type="button" onClick={() => setOn(on === i ? null : i)} aria-expanded={on === i}>
              <span className="cty-k">{v.key}</span>
              <span className="cty-name display">{v.short}</span>
              <span className="cty-line">{v.line}</span>
            </button>
            <ul className="cty-svc">{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </li>
        ))}
      </ol>
      <div ref={pic} className={`cty-pic${on !== null ? " is-on" : ""}`} aria-hidden="true">
        {verticals.map((v, i) => <div key={v.key} className={on === i ? "is-on" : undefined}><VerticalArt v={v} sizes="320px" /></div>)}
      </div>
    </div>
  );
}
