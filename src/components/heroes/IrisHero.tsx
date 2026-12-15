"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reel } from "./reel";

gsap.registerPlugin(ScrollTrigger);
const stops = ["22", "16", "11", "8", "5.6", "4", "2.8", "2", "1.4"];

// Option A: a camera iris opens on our footage as you scroll.
export default function IrisHero() {
  const sec = useRef<HTMLElement>(null);
  const shot = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);
  const fnum = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const draw = (p: number) => {
      const w = innerWidth, h = innerHeight;
      const r0 = Math.min(w, h) * 0.17, r1 = Math.hypot(w, h) * 0.62;
      const r = r0 + (r1 - r0) * gsap.parseEase("power2.in")(p);
      const rot = p * 100;
      const pts = Array.from({ length: 8 }, (_, i) => {
        const a = ((i * 45 + rot) * Math.PI) / 180;
        return `${(w / 2 + Math.cos(a) * r).toFixed(1)}px ${(h / 2 + Math.sin(a) * r).toFixed(1)}px`;
      });
      if (shot.current) shot.current.style.clipPath = `polygon(${pts.join(",")})`;
      if (left.current) left.current.style.transform = `translateX(${-p * 60}vw)`;
      if (right.current) right.current.style.transform = `translateX(${p * 60}vw)`;
      if (fnum.current) fnum.current.textContent = `ƒ/${stops[Math.min(stops.length - 1, Math.floor(p * stops.length))]}`;
    };
    draw(0);
    const st = ScrollTrigger.create({ trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.5, onUpdate: (s) => draw(s.progress), onRefresh: (s) => draw(s.progress) });
    let i = 0;
    const imgs = shot.current!.querySelectorAll<HTMLElement>(".opt-still");
    const id = setInterval(() => { imgs[i].classList.remove("is-on"); i = (i + 1) % imgs.length; imgs[i].classList.add("is-on"); }, 3000);
    return () => { st.kill(); clearInterval(id); };
  }, []);

  return (
    <section ref={sec} className="optA">
      <div className="opt-stick">
        <div className="optA-title display">
          <span ref={left}>We make</span>
          <span ref={right}>you <em>feel.</em></span>
        </div>
        <div ref={shot} className="optA-shot">
          {reel.map((r, i) => (
            <div key={r.src} className={`opt-still${i === 0 ? " is-on" : ""}`}><Image src={r.src} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} /></div>
          ))}
        </div>
        <div className="opt-hud"><span><span className="rec opt-dot" /> Aperture <span ref={fnum}>ƒ/22</span></span><span>Scroll to open ↓</span></div>
      </div>
    </section>
  );
}
