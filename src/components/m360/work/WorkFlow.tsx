"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { work, short } from "./data";

// Option F: a 3D cover flow. The project in front faces you; the others turn away to the sides.
// Drag, swipe, use the arrows or click a side card to bring it to the front.
export default function WorkFlow() {
  const [on, setOn] = useState(0);
  const start = useRef<number | null>(null);
  const go = (i: number) => setOn(Math.max(0, Math.min(work.length - 1, i)));
  const p = work[on];
  return (
    <section className="wk-cf" aria-label="Selected work">
      <div className="wk-cf-stage"
        onPointerDown={(e) => { start.current = e.clientX; }}
        onPointerUp={(e) => { if (start.current === null) return; const d = e.clientX - start.current; start.current = null; if (Math.abs(d) > 40) go(on + (d < 0 ? 1 : -1)); }}>
        {work.map((w, i) => {
          const d = i - on, a = Math.abs(d);
          return (
            <Link key={w.slug} href={`/work/${w.slug}`} draggable={false} className={`wk-cf-card${d === 0 ? " is-on" : ""}`} data-cursor={d === 0 ? "view" : undefined}
              onClick={(e) => { if (d !== 0) { e.preventDefault(); go(i); } }}
              style={{ transform: `translateX(${d * 62}%) translateZ(${-a * 160}px) rotateY(${d === 0 ? 0 : d < 0 ? 48 : -48}deg)`, zIndex: 10 - a, opacity: a > 2 ? 0 : 1 }}
              aria-label={`${w.name}, ${w.client}`}>
              <Image src={w.image} alt={w.imageAlt} fill sizes="(max-width: 900px) 80vw, 46vw" style={{ objectFit: "cover" }} draggable={false} />
              <span className="wk-cf-reflect" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
      <div className="wk-cf-foot">
        <button type="button" className="wk-cf-arrow" onClick={() => go(on - 1)} disabled={on === 0} aria-label="Previous project">←</button>
        <div key={p.slug} className="wk-cf-text">
          <span className="label" style={{ color: "var(--red)" }}>{p.category} · {p.client}</span>
          <span className="wk-cf-name display">{p.name}</span>
          <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
        </div>
        <button type="button" className="wk-cf-arrow" onClick={() => go(on + 1)} disabled={on === work.length - 1} aria-label="Next project">→</button>
      </div>
    </section>
  );
}
