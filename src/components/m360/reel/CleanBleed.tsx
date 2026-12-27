"use client";
import { useRef, useState } from "react";
import { ReelBg, ReelModal } from "./shared";

// Option 5: nothing but the film. Edge to edge, one small title, and a round Play button that follows your cursor anywhere on it.
export default function CleanBleed() {
  const sec = useRef<HTMLElement>(null);
  const btn = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const move = (e: React.PointerEvent) => {
    const r = sec.current!.getBoundingClientRect();
    if (btn.current) btn.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
  };
  return (
    <section ref={sec} className="cb" aria-label="Showreel" onPointerMove={move}>
      <button type="button" className="cb-hit" data-cursor="none" onClick={() => setOpen(true)} aria-label="Play the showreel with sound">
        <ReelBg />
        <span className="cb-shade" aria-hidden="true" />
        <span ref={btn} className="cb-play" aria-hidden="true">Play</span>
      </button>
      <div className="cb-meta">
        <span className="label">Showreel</span>
        <span className="label">Redon Films · 2016–2026</span>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
