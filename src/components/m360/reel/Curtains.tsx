"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

gsap.registerPlugin(ScrollTrigger);

// Option 1: a private screening. Red velvet curtains part as you scroll, revealing the reel on a cinema screen above rows of seats.
export default function Curtains() {
  const sec = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.5 } });
      tl.to(".ct2-l", { xPercent: -100, ease: "power1.inOut" }, 0)
        .to(".ct2-r", { xPercent: 100, ease: "power1.inOut" }, 0)
        .fromTo(".ct2-screen", { scale: 0.86, filter: "brightness(.35)" }, { scale: 1, filter: "brightness(1)", ease: "none" }, 0)
        .fromTo(".ct2-play", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, 0.7);
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="ct2" aria-label="Showreel">
      <div className="ct2-stick">
        <div className="ct2-screen"><ReelBg /><span className="ct2-glow" aria-hidden="true" /></div>
        <span className="ct2-valance" aria-hidden="true" />
        <span className="ct2-l" aria-hidden="true" /><span className="ct2-r" aria-hidden="true" />
        <div className="ct2-play">
          <span className="label">Now showing · The Redon Films reel</span>
          <button type="button" className="ct2-btn" onClick={() => setOpen(true)} data-cursor="view"><PlayIcon /> Play with sound</button>
        </div>
        <div className="ct2-seats" aria-hidden="true">{Array.from({ length: 3 }, (_, r) => <div key={r} className="ct2-row">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>)}</div>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
