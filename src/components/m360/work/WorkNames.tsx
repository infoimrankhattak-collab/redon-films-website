"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { work } from "./data";

// Option E: the project names as huge type, one per line. Point at a name and its picture
// floats up beside the cursor and follows it; the other names fade back.
export default function WorkNames() {
  const [on, setOn] = useState<number | null>(null);
  const box = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current, f = float.current;
    if (!el || !f) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, last = performance.now();
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const tick = (now: number) => {
      const k = 1 - Math.pow(0.001, (now - last) / 1000 * 1.2); last = now;
      const dx = tx - x; x += dx * k; y += (ty - y) * k;
      f.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${Math.max(-8, Math.min(8, dx * 0.05))}deg)`;
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={box} className={`wk-nm${on !== null ? " is-hover" : ""}`} aria-label="Selected work" onPointerLeave={() => setOn(null)}>
      <ol className="wk-nm-list">
        {work.map((p, i) => (
          <li key={p.slug} className={on === i ? "is-on" : undefined}>
            <Link href={`/work/${p.slug}`} className="wk-nm-row" data-cursor="view" onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} aria-label={`${p.name}, ${p.client}`}>
              <span className="wk-nm-thumb"><Image src={p.image} alt="" fill sizes="40vw" style={{ objectFit: "cover" }} /></span>
              <span className="wk-nm-n label">0{i + 1}</span>
              <span className="wk-nm-name display">{p.name}</span>
              <span className="wk-nm-meta label"><span>{p.category}</span><span>{p.client}</span></span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={float} className="wk-nm-float" aria-hidden="true">
        {work.map((p, i) => (
          <div key={p.slug} className={`wk-nm-img${on === i ? " is-on" : ""}`}><Image src={p.image} alt="" fill sizes="420px" style={{ objectFit: "cover" }} /></div>
        ))}
      </div>
    </section>
  );
}
