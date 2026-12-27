"use client";
import { useEffect, useRef, useState } from "react";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

// Option 4: an old television in a dark room. When it scrolls into view it switches on, line first, then the picture: the reel.
export default function CrtTv() {
  const sec = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.45 });
    io.observe(sec.current!);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={sec} className={`tv2 ${on ? "is-on" : ""}`} aria-label="Showreel">
      <div className="tv2-copy">
        <span className="label" style={{ color: "var(--red)" }}>Tonight on Redon</span>
        <h2 className="display tv2-h">The reel.<br /><em className="serif">Ten years, two minutes.</em></h2>
        <p>Documentaries, campaigns, stages and pages, cut together. Turn the sound up.</p>
        <button type="button" className="ct2-btn" onClick={() => setOpen(true)} data-cursor="view"><PlayIcon /> Watch with sound</button>
      </div>
      <div className="tv2-set">
        <span className="tv2-ant" aria-hidden="true" />
        <div className="tv2-body">
          <div className="tv2-screen">
            <div className="tv2-pic"><ReelBg /></div>
            <span className="tv2-scan" aria-hidden="true" />
            <span className="tv2-flash" aria-hidden="true" />
            <span className="tv2-ch label" aria-hidden="true">CH 01 · RF</span>
          </div>
          <div className="tv2-panel" aria-hidden="true"><i /><i /><span className="tv2-grille" /></div>
        </div>
        <span className="tv2-legs" aria-hidden="true" />
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
