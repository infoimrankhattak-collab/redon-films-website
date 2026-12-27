"use client";
import Link from "next/link";
import { useState } from "react";
import { menu, Pic, Top, useArrows, type MenuProps } from "./shared";

// Option 4: six shutter blades. The one you point at opens wide and turns to colour.
export default function Shutter({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(3);
  useArrows(keys, setOn);
  return (
    <div className="mx m-sh">
      <Top onClose={onClose} />
      <nav className="m-sh-row" aria-label="Menu">
        {menu.map((m, i) => (
          <Link key={m.n} href={m.href} onClick={onClose} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={i === on ? "is-on" : undefined}>
            <span className="m-sh-pic"><Pic m={m} sizes="60vw" /></span>
            <small>{m.n}</small>
            <b>{m.label}</b>
            <em>{m.sub} →</em>
          </Link>
        ))}
      </nav>
    </div>
  );
}
