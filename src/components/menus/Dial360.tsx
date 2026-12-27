"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { menu, Pic, Top, useArrows, useSteps, type MenuProps } from "./shared";

// Option 3: a camera mode dial for Media 360. The dial turns to the word you point at; the words stay level and stay put.
const STEP = 19;
const angle = (i: number) => (i - (menu.length - 1) / 2) * STEP;
export default function Dial360({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(1);
  useArrows(keys, setOn);
  const steps = useSteps(setOn);
  const cur = menu[on];
  return (
    <div className="mx m-dl" {...steps}>
      <Top onClose={onClose} />
      <div className="m-dl-wheel" aria-hidden="true">
        <svg viewBox="-100 -100 200 200" style={{ transform: `rotate(${angle(on) * 3}deg)` }}>
          <circle r="99" /><circle r="72" />
          {Array.from({ length: 120 }, (_, k) => <line key={k} x1={k % 8 ? 95 : 90} x2="99" y1="0" y2="0" transform={`rotate(${k * 3})`} className={k % 8 ? undefined : "big"} />)}
        </svg>
        <b>{on * 60 + 60}°</b>
      </div>
      <span className="m-dl-mark" style={{ "--a": `${angle(on)}deg` } as CSSProperties} aria-hidden="true" />
      <nav aria-label="Menu" className="m-dl-list">
        {menu.map((m, i) => (
          <Link key={m.n} href={m.href} onClick={onClose} onFocus={() => setOn(i)} onMouseEnter={() => setOn(i)} className={i === on ? "is-on" : undefined}
            style={{ "--a": `${angle(i)}deg` } as CSSProperties}><span>{m.label}</span></Link>
        ))}
      </nav>
      <Link href={cur.href} onClick={onClose} className="m-dl-pic" tabIndex={-1} aria-hidden="true">
        {menu.map((m, i) => <span key={m.n} className={i === on ? "is-on" : undefined}><Pic m={m} sizes="45vw" /></span>)}
        <em><small>{cur.n} / 06</small>{cur.sub} →</em>
      </Link>
    </div>
  );
}
