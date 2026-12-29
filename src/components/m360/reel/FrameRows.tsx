"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { wall } from "./wall";
import { ReelModal, PlayIcon } from "./shared";
import { useOnLeave } from "@/lib/useOnLeave";

// Option 15: four rows of photos from our projects streaming past in opposite directions, like the moving marquee,
// faster when you scroll faster. A big red Play sits in the middle of the stream.
export default function FrameRows({ id }: { id?: string }) {
  const [open, setOpen] = useState(false);
  useOnLeave(() => setOpen(false));
  const rows = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let last = window.scrollY, v = 0, raf = 0, x = 0;
    const tick = () => {
      const y = window.scrollY; v = v * 0.9 + (y - last) * 0.1; last = y;
      x += 0.6 + Math.abs(v) * 0.5;
      const el = rows.current, row = el?.firstElementChild as HTMLElement | null;
      // Each row holds its photos twice and one loop is half of it. One set is wider than the screen, so a photo never shows twice.
      const p = row ? (row.scrollWidth + 14) / 2 : 2000;
      el?.style.setProperty("--p", `${p}px`);
      el?.style.setProperty("--x", `${x % p}px`);
      raf = requestAnimationFrame(tick);
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section id={id} className="fr" aria-label="Showreel">
      <div ref={rows} className="fr-rows" aria-hidden="true">
        {wall.map((shots, r) => (
          <div key={r} className={`fr-row ${r % 2 ? "is-rev" : ""}`}>
            {[...shots, ...shots].map((c, i) => (
              <div key={i} className="fr-frame"><Image src={c.src} alt="" fill sizes="360px" style={{ objectFit: "cover" }} /><span className="label">{c.label}</span></div>
            ))}
          </div>
        ))}
      </div>
      <button type="button" className="fr-play" onClick={() => setOpen(true)} data-cursor="view" aria-label="Play the showreel with sound">
        <span className="display">Showreel</span>
        <span className="fr-dot"><PlayIcon size={26} /></span>
      </button>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
