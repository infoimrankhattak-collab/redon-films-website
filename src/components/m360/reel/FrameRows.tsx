"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clips } from "./clips";
import { ReelModal, PlayIcon } from "./shared";

// Option 15: two rows of frames from our projects streaming past in opposite directions, like the moving marquee,
// faster when you scroll faster. A big red Play sits in the middle of the stream.
export default function FrameRows({ id }: { id?: string }) {
  const [open, setOpen] = useState(false);
  const rows = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let last = window.scrollY, v = 0, raf = 0, x = 0;
    const tick = () => {
      const y = window.scrollY; v = v * 0.9 + (y - last) * 0.1; last = y;
      x += 0.6 + Math.abs(v) * 0.5;
      const el = rows.current, row = el?.firstElementChild as HTMLElement | null;
      // One loop is a quarter of a row (the clips repeat four times), so the wrap is seamless at any screen width.
      const p = row ? (row.scrollWidth + 14) / 4 : 2000;
      el?.style.setProperty("--p", `${p}px`);
      el?.style.setProperty("--x", `${x % p}px`);
      raf = requestAnimationFrame(tick);
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const set = [...clips, ...clips, ...clips, ...clips];
  return (
    <section id={id} className="fr" aria-label="Showreel">
      <div ref={rows} className="fr-rows" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => (
          <div key={r} className={`fr-row ${r % 2 ? "is-rev" : ""}`}>
            {(r % 2 ? [...set].reverse() : set).map((c, i) => (
              <div key={i} className="fr-frame"><Image src={c.image} alt="" fill sizes="360px" style={{ objectFit: "cover" }} /><span className="label">{c.label}</span></div>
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
