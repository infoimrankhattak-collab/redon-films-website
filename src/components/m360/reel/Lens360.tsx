"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

gsap.registerPlugin(ScrollTrigger);

// Option 13: the 360 lens. The reel plays inside a circle wearing the same turning degree dial as the hero.
// As you scroll the lens opens until the film fills the screen.
export default function Lens360() {
  const sec = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.fromTo(".ln-media", { clipPath: "circle(18% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "power2.in" }, 0)
        .fromTo(".ln-dial", { scale: 1, opacity: 1 }, { scale: 4, opacity: 0, ease: "power2.in" }, 0)
        .fromTo(".ln-word", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0)
        .fromTo(".ln-end", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2 }, 0.8);
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="ln" aria-label="Showreel">
      <div className="ln-stick">
        <div className="ln-media"><ReelBg /><span className="ln-shade" aria-hidden="true" /></div>
        <svg className="ln-dial" viewBox="-300 -300 600 600" aria-hidden="true">
          <g className="h360-spin">
            {Array.from({ length: 120 }, (_, i) => {
              const a = (i * 3 * Math.PI) / 180, big = i % 10 === 0, r1 = big ? 214 : 222;
              return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * 232} y2={Math.sin(a) * 232} stroke={big ? "var(--red)" : "#555"} strokeWidth={big ? 2 : 1} />;
            })}
            {[0, 90, 180, 270].map((d) => { const a = ((d - 90) * Math.PI) / 180; return <text key={d} x={Math.cos(a) * 252} y={Math.sin(a) * 252 + 5} textAnchor="middle">{d}°</text>; })}
          </g>
        </svg>
        <div className="ln-word display" aria-hidden="true"><span>Show</span><span>reel</span></div>
        <div className="ln-end">
          <span className="label">Media 360 · Showreel</span>
          <button type="button" className="ct2-btn" onClick={() => setOpen(true)} data-cursor="view"><PlayIcon /> Play with sound</button>
        </div>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
