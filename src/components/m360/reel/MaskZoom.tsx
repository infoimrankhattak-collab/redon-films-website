"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

gsap.registerPlugin(ScrollTrigger);

// Option 2: the reel plays inside the giant letters of REEL. Scroll and you fly through the letters until the film fills the screen.
export default function MaskZoom() {
  const sec = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.fromTo(".mz-mask", { scale: 1 }, { scale: 26, ease: "power2.in", duration: 1 }, 0)
        .to(".mz-mask", { opacity: 0, duration: 0.15 }, 0.85)
        .fromTo(".mz-kick", { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0)
        .fromTo(".mz-end", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.15 }, 0.9);
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="mz" aria-label="Showreel">
      <div className="mz-stick">
        <ReelBg className="mz-bg" />
        <div className="mz-mask" aria-hidden="true"><span className="display">REEL</span></div>
        <span className="mz-kick label">Scroll into the reel</span>
        <div className="mz-end">
          <h2 className="display mz-h">Ten years of stories.</h2>
          <button type="button" className="ct2-btn" onClick={() => setOpen(true)} data-cursor="view"><PlayIcon /> Watch with sound</button>
        </div>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
