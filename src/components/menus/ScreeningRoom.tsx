"use client";
import Link from "next/link";
import { useState } from "react";
import { Disciplines, menu, Pic, Top, useArrows, type MenuProps } from "./shared";

// Option 1: the whole screen becomes the place you are pointing at.
export default function ScreeningRoom({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(1);
  useArrows(keys, setOn);
  return (
    <div className="mx m-sr">
      {menu.map((m, i) => <div key={m.n} className={`m-sr-bg${i === on ? " is-on" : ""}`}><Pic m={m} /></div>)}
      <div className="m-sr-shade" />
      <Top onClose={onClose} />
      <nav className="m-sr-list" aria-label="Menu">
        {menu.map((m, i) => (
          <Link key={m.n} href={m.href} onClick={onClose} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={i === on ? "is-on" : undefined}>
            <small>{m.n}</small><span>{m.label}</span><em>{m.sub}</em>
          </Link>
        ))}
      </nav>
      <Disciplines onClose={onClose} />
    </div>
  );
}
