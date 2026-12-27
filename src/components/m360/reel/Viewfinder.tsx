"use client";
import { useEffect, useRef, useState } from "react";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

// Option 3: you look at the reel through our camera's viewfinder. REC blinks, the timecode runs and the focus box follows your pointer.
export default function Viewfinder() {
  const sec = useRef<HTMLElement>(null);
  const focus = useRef<HTMLSpanElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let f = 0;
    const id = setInterval(() => { f++; if (tc.current) tc.current.textContent = `00:${String(Math.floor(f / 1440) % 60).padStart(2, "0")}:${String(Math.floor(f / 24) % 60).padStart(2, "0")}:${String(f % 24).padStart(2, "0")}`; }, 1000 / 24);
    return () => clearInterval(id);
  }, []);
  const move = (e: React.PointerEvent) => {
    const r = sec.current!.getBoundingClientRect();
    if (focus.current) focus.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
  };
  return (
    <section ref={sec} className="vf" aria-label="Showreel" onPointerMove={move}>
      <ReelBg className="vf-bg" />
      <span className="vf-vig" aria-hidden="true" />
      <div className="vf-hud" aria-hidden="true">
        <span className="vf-c tl" /><span className="vf-c tr" /><span className="vf-c bl" /><span className="vf-c br" />
        <span className="vf-cross" />
        <span ref={focus} className="vf-focus" />
        <div className="vf-top label"><span className="vf-rec"><b /> REC</span><span ref={tc}>00:00:00:00</span><span>4K · 24p</span><span className="vf-bat"><i /><i /><i /> 87%</span></div>
        <div className="vf-bottom label"><span>ISO 800</span><span>f/2.8</span><span>1/50</span><span>5600K</span><span className="vf-meter">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ animationDelay: `${i * -0.13}s` }} />)}</span></div>
      </div>
      <div className="vf-copy">
        <span className="label">Redon Films · Showreel</span>
        <h2 className="display vf-h">Through<br />our lens.</h2>
        <button type="button" className="ct2-btn" onClick={() => setOpen(true)} data-cursor="view"><PlayIcon /> Roll the reel</button>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
