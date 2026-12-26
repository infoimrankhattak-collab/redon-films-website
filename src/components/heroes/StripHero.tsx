"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reel } from "./reel";

gsap.registerPlugin(ScrollTrigger);

// Option B: a strip of film runs past a playhead as you scroll.
export default function StripHero({ home = false, reelUrl }: { home?: boolean; reelUrl?: string }) {
  const sec = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const tcode = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let skew = 0;
    const setSkew = gsap.quickTo(strip.current, "skewX", { duration: 0.5, ease: "power3" });
    const st = ScrollTrigger.create({
      trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.6,
      onUpdate: (s) => {
        const el = strip.current!;
        const max = el.scrollWidth - innerWidth;
        gsap.set(el, { x: -max * s.progress });
        skew = gsap.utils.clamp(-8, 8, s.getVelocity() / -400);
        setSkew(skew);
        const f = Math.floor(s.progress * 24 * 40);
        if (tcode.current) tcode.current.textContent = `00:00:${String(Math.floor(f / 24)).padStart(2, "0")}:${String(f % 24).padStart(2, "0")}`;
      },
    });
    const calm = setInterval(() => setSkew(0), 200);
    return () => { st.kill(); clearInterval(calm); };
  }, []);

  return (
    <section ref={sec} id={home ? "top" : undefined} className={`optB${home ? " is-home" : ""}`}>
      <div className="opt-stick optB-stick">
        <div className="optB-head-row">
          {home
            ? <h1 className="display optB-title hero-in">Ten years of<br />looking <em>closer.</em></h1>
            : <h2 className="display optB-title">We make<br />you <em>feel.</em></h2>}
          {home && (
            <div className="optB-intro hero-in" style={{ animationDelay: "1.8s" }}>
              <p>A 360° media company for brands, governments and development partners. <em>Film, events, design, coverage and training.</em></p>
              {reelUrl && (
                <a href={reelUrl} target="_blank" rel="noopener noreferrer" className="pulse hero2-play">
                  <span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="var(--bone)" /></svg></span>
                  Play the reel
                </a>
              )}
            </div>
          )}
        </div>
        <div className="optB-track">
          <div ref={strip} className="optB-strip">
            {[...reel, ...reel].map((r, i) => (
              <figure key={i} className="optB-frame">
                <Image src={r.src} alt="" fill sizes="40vw" style={{ objectFit: "cover" }} />
                <figcaption><span>{r.code}</span><span>{r.tag}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="optB-head" aria-hidden="true"><span ref={tcode}>00:00:00:00</span></div>
        </div>
        <div className="opt-hud"><span><span className="rec opt-dot" /> Rolling</span><span>Scroll to run the film →</span></div>
      </div>
    </section>
  );
}
