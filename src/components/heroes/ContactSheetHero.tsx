"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reel } from "./reel";

gsap.registerPlugin(ScrollTrigger);
const PICK = 6;
const frames = Array.from({ length: 16 }, (_, i) => reel[(i * 7 + Math.floor(i / 4)) % reel.length]);

// Option F: a contact sheet. A red grease pencil circles the frame we'd pick, and scrolling dives into it.
export default function ContactSheetHero() {
  const sec = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const pick = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const origin = () => {
        const p = pick.current!;
        return `${p.offsetLeft + p.offsetWidth / 2}px ${p.offsetTop + p.offsetHeight / 2}px`;
      };
      const fill = () => {
        const p = pick.current!;
        return Math.max(innerWidth / p.offsetWidth, innerHeight / p.offsetHeight) * 1.3;
      };
      // How far to slide so the circled frame ends up centred on screen.
      const shift = () => {
        const p = pick.current!, sh = sheet.current!;
        const cx = sh.offsetLeft + p.offsetLeft + p.offsetWidth / 2;
        const cy = sh.offsetTop - sh.offsetHeight / 2 + p.offsetTop + p.offsetHeight / 2;
        // GSAP folds the CSS translate (-50%) into y, so keep it in the target.
        return { x: innerWidth / 2 - cx, y: innerHeight / 2 - cy - sh.offsetHeight / 2 };
      };
      gsap.set(sheet.current, { transformOrigin: origin() });
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true,
          onRefresh: () => gsap.set(sheet.current, { transformOrigin: origin() }) },
      })
        .to(copy.current, { autoAlpha: 0, y: -40, duration: 0.2 }, 0)
        .to(sheet.current, { scale: () => fill(), x: () => shift().x, y: () => shift().y, ease: "power2.in", duration: 0.8 }, 0.1)
        .to(sheet.current!.querySelectorAll(".optF-frame:not(.is-pick)"), { opacity: 0, duration: 0.4 }, 0.4);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} className="optF">
      <div className="opt-stick">
        <div ref={sheet} className="optF-sheet">
          {frames.map((r, i) => (
            <div key={i} ref={i === PICK ? pick : undefined} className={`optF-frame${i === PICK ? " is-pick" : ""}`}>
              <Image src={r.src} alt="" fill sizes="(max-width: 900px) 33vw, 16vw" style={{ objectFit: "cover" }} />
              <span className="optF-edge">{12 + Math.floor(i / 2)}{i % 2 ? "A" : ""} ▸</span>
              {i === PICK && (
                <svg className="optF-circle" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M18 70 C 14 22, 120 2, 178 30 C 206 46, 196 104, 120 118 C 60 128, 4 112, 10 66 C 14 40, 50 20, 90 16" />
                </svg>
              )}
              {i === PICK && <span className="optF-note" aria-hidden="true">this one.</span>}
            </div>
          ))}
        </div>
        <div ref={copy} className="optF-copy">
          <h2 className="display optF-title">We make<br />you <em>feel.</em></h2>
        </div>
        <div className="opt-hud"><span>Contact sheet · Roll 07</span><span>Scroll into the frame ↓</span></div>
      </div>
    </section>
  );
}
