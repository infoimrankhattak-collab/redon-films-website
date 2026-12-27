"use client";
import { useEffect, useRef, useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option N: the crew stands on a turning 3D drum. Drag (or use the arrows) to spin it; whoever faces you is named below.
export default function TeamCylinder({ team }: { team: Person[] }) {
  const n = team.length, step = 360 / n;
  const [angle, setAngle] = useState(0);
  const a = useRef(0), drag = useRef<{ x: number; a: number } | null>(null), idle = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => { if (idle.current && !drag.current) { a.current -= 0.06; setAngle(a.current); } raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const front = ((Math.round(-angle / step) % n) + n) % n;
  const go = (d: number) => { idle.current = false; a.current = Math.round(a.current / step) * step - d * step; setAngle(a.current); };

  return (
    <div className="cy" onMouseEnter={() => (idle.current = false)} onMouseLeave={() => (idle.current = true)}>
      <div className="cy-stage"
        onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag.current = { x: e.clientX, a: a.current }; idle.current = false; }}
        onPointerMove={(e) => { if (!drag.current) return; a.current = drag.current.a + (e.clientX - drag.current.x) * 0.25; setAngle(a.current); }}
        onPointerUp={() => { drag.current = null; a.current = Math.round(a.current / step) * step; setAngle(a.current); }}
        onPointerCancel={() => { drag.current = null; }}>
        <div className="cy-drum" style={{ transform: `translateZ(calc(var(--R) * -1)) rotateY(${angle}deg)` }}>
          {team.map((p, i) => (
            <div key={p.name} className={`cy-face ${i === front ? "is-front" : ""}`} style={{ transform: `rotateY(${i * step}deg) translateZ(var(--R))` }}>
              <Portrait p={p} sizes="240px" />
            </div>
          ))}
        </div>
      </div>
      <div className="cy-info" aria-live="polite">
        <button type="button" className="cy-arrow" onClick={() => go(-1)} aria-label="Previous person">←</button>
        <div key={front} className="cy-text">
          <span className="label cy-no">{String(front + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          <h3 className="display cy-name">{team[front].name}</h3>
          <p className="cy-role">{team[front].role}</p>
        </div>
        <button type="button" className="cy-arrow" onClick={() => go(1)} aria-label="Next person">→</button>
      </div>
    </div>
  );
}
