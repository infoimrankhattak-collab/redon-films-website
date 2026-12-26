"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { work } from "./data";

// Option H: scroll to zoom through the work. Each project opens out of a small window in the
// middle of the one before, until it fills the screen, then the next one opens inside it.
export default function WorkZoom() {
  const sec = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [on, setOn] = useState(0);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const el = sec.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) * (work.length - 1);
      layers.current.forEach((l, i) => {
        if (!l) return;
        const t = Math.min(1, Math.max(0, p - i + 1)); // 0 = small window, 1 = full screen
        const ins = (1 - t) * 38;
        l.style.clipPath = `inset(${ins}% ${ins}% ${ins}% ${ins}% round ${(1 - t) * 18}px)`;
        (l.firstElementChild as HTMLElement).style.transform = `scale(${1.25 - t * 0.25})`;
      });
      setOn(Math.round(p));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const p = work[on];
  return (
    <section ref={sec} className="wk-zm" style={{ height: `${work.length * 100}svh` }} aria-label="Selected work">
      <div className="wk-zm-stick">
        {work.map((w, i) => (
          <div key={w.slug} ref={(el) => { layers.current[i] = el; }} className="wk-zm-layer" style={{ zIndex: i + 1 }}>
            <div className="wk-zm-img"><Image src={w.image} alt={w.imageAlt} fill sizes="100vw" style={{ objectFit: "cover" }} /></div>
          </div>
        ))}
        <span className="wk-zm-shade" aria-hidden="true" />
        <div key={p.slug} className="wk-zm-text">
          <span className="label">0{on + 1} / 0{work.length} · {p.category} · {p.client}</span>
          <span className="wk-zm-name display">{p.name}</span>
          <Link href={`/work/${p.slug}`} className="wk-zm-btn" data-cursor="view">View project →</Link>
        </div>
      </div>
    </section>
  );
}
