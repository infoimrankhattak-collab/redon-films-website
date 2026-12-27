"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroVideo from "./HeroVideo";
import FilmGrain from "./FilmGrain";

gsap.registerPlugin(ScrollTrigger);

// Stills from our own work play inside the giant letters, then fill the screen.
const reel = [
  { src: "/images/work/connecting-pakistan/village-aerial.jpg", tag: "Connecting Pakistan" },
  { src: "/images/work/apt/branding-corner.jpg", tag: "APT Symposium 2026" },
  { src: "/images/work/lasoona-clean.jpg", tag: "Lasoona" },
  { src: "/images/work/lasbela.jpg", tag: "Lasbela" },
  { src: "/images/studio.jpg", tag: "The studio" },
];

const tc = (ms: number) => {
  const f = Math.floor((ms / 1000) * 24);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(f / 86400))}:${p(Math.floor(f / 1440) % 60)}:${p(Math.floor(f / 24) % 60)}:${p(f % 24)}`;
};

export default function Hero({ reelUrl }: { reelUrl: string }) {
  const section = useRef<HTMLElement>(null);
  const mask = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const reticle = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const [shot, setShot] = useState(0);

  // Cycle the stills.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setShot((s) => (s + 1) % reel.length), 3200);
    return () => clearInterval(id);
  }, []);

  // Running timecode, a focus reticle that follows the cursor, and a little mouse parallax.
  useEffect(() => {
    const t0 = performance.now();
    const m = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
    let raf = 0;
    const move = (e: MouseEvent) => { m.tx = e.clientX; m.ty = e.clientY; };
    const tick = (now: number) => {
      if (time.current) time.current.textContent = tc(now - t0);
      m.x += (m.tx - m.x) * 0.08; m.y += (m.ty - m.y) * 0.08;
      if (reticle.current) reticle.current.style.transform = `translate(${m.x}px, ${m.y}px)`;
      if (media.current) media.current.style.translate = `${(m.x / innerWidth - 0.5) * -24}px ${(m.y / innerHeight - 0.5) * -16}px`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  // Scroll: zoom through the full stop of "feel." until our footage fills the screen.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      // Offsets ignore transforms, so this is right even mid-intro or mid-zoom.
      const origin = () => {
        let x = 0, y = 0;
        let el: HTMLElement | null = dot.current;
        while (el && el !== mask.current) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
        const d = dot.current!;
        // Aim at the solid middle of the dot (Barlow's period sits low in its box).
        return `${x + d.offsetWidth * 0.5}px ${y + d.offsetHeight * 0.78}px`;
      };
      // Just enough zoom for the dot to cover the screen; bigger only costs frames.
      const fill = () => {
        const d = dot.current!;
        const r = Math.max(d.offsetWidth * 0.3, 8);
        return Math.min(60, Math.hypot(innerWidth, innerHeight) / r);
      };
      gsap.set(mask.current, { transformOrigin: origin() });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true,
          onRefresh: () => gsap.set(mask.current, { transformOrigin: origin() }),
        },
      });
      tl.to(hud.current, { autoAlpha: 0, duration: 0.25 }, 0)
        .to(dot.current, { color: "#ffffff", duration: 0.3 }, 0.1)
        .fromTo(mask.current, { scale: 1 }, { scale: () => fill(), ease: "power2.in", duration: 0.6, immediateRender: false }, 0.05)
        .set(mask.current, { autoAlpha: 0 }, 0.65)
        .fromTo(media.current, { scale: 1.18 }, { scale: 1, duration: 0.75 }, 0)
        .fromTo(after.current, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.78);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="top" className="hero2" aria-label="We make you feel.">
      <div className="hero2-stick">
        <div ref={media} className="hero2-media" aria-hidden="true">
          {reel.map((r, i) => (
            <div key={r.src} className={`hero2-still${i === shot ? " is-on" : ""}`}>
              <Image src={r.src} alt="" fill sizes="100vw" priority={i === 0} style={{ objectFit: "cover" }} />
            </div>
          ))}
          <div className="hero2-video"><HeroVideo /></div>
        </div>

        {/* Black sheet that multiplies over the footage: white letters become windows. */}
        <div ref={mask} className="hero2-mask">
          <h1 className="display hero2-title">
            <span className="hero2-line"><span>We make</span></span>
            <span className="hero2-line"><span>you feel<span ref={dot} className="hero2-dot">.</span></span></span>
          </h1>
        </div>

        <FilmGrain />

        <div ref={hud} className="hero2-hud" aria-hidden="true">
          <span className="hero2-corner tl" /><span className="hero2-corner tr" /><span className="hero2-corner bl" /><span className="hero2-corner br" />
          <div className="hero2-hud-row top">
            <span className="hero2-rec"><span className="rec" /> REC <span ref={time}>00:00:00:00</span></span>
            <span className="hide-sm">ISO 800 · 24 FPS · ƒ/1.8 · 4K</span>
          </div>
          <div className="hero2-hud-row bottom">
            <span>Now showing · {reel[shot].tag}</span>
            <span className="hero2-cue">Scroll to roll <span>↓</span></span>
          </div>
          <div ref={reticle} className="hero2-reticle"><span /></div>
        </div>

        <div ref={after} className="hero2-after">
          <p>
            An independent production studio telling stories for brands, governments and development partners.
            <em> Film, culture, impact.</em>
          </p>
          <a href={reelUrl} target="_blank" rel="noopener noreferrer" className="pulse hero2-play">
            <span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="var(--bone)" /></svg></span>
            Play the reel
          </a>
        </div>
      </div>
    </section>
  );
}
