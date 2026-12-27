"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Disciplines, menu, Pic, Top, useArrows, useSteps, type MenuProps } from "./shared";

// Option 6: a strip of film pulled through the gate. Scroll, swipe or use the arrows, and the frame you want stops in the light.
export default function FilmStrip({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(1);
  useArrows(keys, setOn);
  const steps = useSteps(setOn);
  return (
    <div className="mx m-fs" {...steps}>
      <Top onClose={onClose} />
      <div className="m-fs-gate">
        <nav className="m-fs-strip" aria-label="Menu" style={{ "--i": on } as CSSProperties}>
          {menu.map((m, i) => (
            <Link key={m.n} href={m.href} onClick={onClose} onFocus={() => setOn(i)} className={i === on ? "is-on" : undefined}>
              <span className="m-fs-pic"><Pic m={m} sizes="55vw" /></span>
              <b>{m.label}</b><small>{m.n}A</small>
            </Link>
          ))}
        </nav>
      </div>
      <div className="m-fs-ctl">
        <button type="button" onClick={() => setOn(Math.max(0, on - 1))} disabled={!on} aria-label="Previous">←</button>
        <span>{menu[on].sub}</span>
        <button type="button" onClick={() => setOn(Math.min(menu.length - 1, on + 1))} disabled={on === menu.length - 1} aria-label="Next">→</button>
      </div>
      <Disciplines onClose={onClose} />
    </div>
  );
}
