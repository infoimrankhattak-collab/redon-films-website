"use client";
import Link from "next/link";
import { useState } from "react";
import { menu, Pic, Top, useArrows, useTimecode, type MenuProps } from "./shared";

// Option 5: an edit suite. Every page is a clip on the timeline; the playhead jumps to it and the monitor plays it.
const wave = (i: number) => Array.from({ length: 34 }, (_, k) => 18 + Math.round(Math.abs(Math.sin(k * 1.7 + i * 2.3) * Math.cos(k * 0.6 + i)) * 78));
export default function EditSuite({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(3);
  const tc = useTimecode();
  useArrows(keys, setOn);
  const cur = menu[on];
  return (
    <div className="mx m-es">
      <Top onClose={onClose}><span className="m-es-tc">{tc}</span></Top>
      <Link href={cur.href} onClick={onClose} className="m-es-mon" tabIndex={-1} aria-hidden="true">
        {menu.map((m, i) => <span key={m.n} className={i === on ? "is-on" : undefined}><Pic m={m} sizes="70vw" /></span>)}
        <b>{cur.label}</b><em>{cur.sub}</em>
      </Link>
      <div className="m-es-tl">
        <div className="m-es-ruler" aria-hidden="true">{menu.map((m, i) => <span key={m.n}>00:0{i}:00</span>)}</div>
        <nav aria-label="Menu" className="m-es-v">
          {menu.map((m, i) => (
            <Link key={m.n} href={m.href} onClick={onClose} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={i === on ? "is-on" : undefined}>
              <span className="m-es-th"><Pic m={m} sizes="17vw" /></span><b>{m.label}</b>
            </Link>
          ))}
        </nav>
        <div className="m-es-a" aria-hidden="true">{menu.map((m, i) => <span key={m.n} className={i === on ? "is-on" : undefined}>{wave(i).map((h, k) => <i key={k} style={{ height: `${h}%` }} />)}</span>)}</div>
        <span className="m-es-head" style={{ left: `${((on + 0.5) / menu.length) * 100}%` }} aria-hidden="true" />
      </div>
    </div>
  );
}
