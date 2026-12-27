"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { work } from "./data";

const C = 6, R = 4;

// Option K: each project picture is cut into small squares. They flip in one by one as the
// mosaic scrolls into view, and when you point at a project its squares pull apart into a
// loose mosaic with the name in red behind them.
export default function MosaicPixels() {
  const box = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={box} className={`mp${inView ? " is-in" : ""}`} aria-label="Selected work">
      {work.map((p, i) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className="mp-t" data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
          <span className="mp-back">
            <span className="label">{p.category} · {p.client}</span>
            <span className="mp-name display">{p.name}</span>
            <span className="mp-go">View project →</span>
          </span>
          <span className="mp-grid" aria-hidden="true">
            {Array.from({ length: C * R }, (_, k) => {
              const x = k % C, y = Math.floor(k / C);
              return <i key={k} style={{ backgroundImage: `url(${p.image})`, backgroundPosition: `${(x / (C - 1)) * 100}% ${(y / (R - 1)) * 100}%`, ["--d" as string]: `${(i * 0.15 + (x + y) * 0.04).toFixed(2)}s`, ["--dx" as string]: `${(x - (C - 1) / 2) * 4}px`, ["--dy" as string]: `${(y - (R - 1) / 2) * 4}px` }} />;
            })}
          </span>
        </Link>
      ))}
    </section>
  );
}
