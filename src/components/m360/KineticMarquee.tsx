"use client";
import { useEffect, useRef } from "react";
import { verticals } from "@/content/site";

const Dot = () => <span aria-hidden="true" className="km-dot" />;

const serviceWords = ["Documentaries", "TV commercials", "PR", "Campaigns", "Branding", "Annual reports", "Offset printing", "Spot UV", "Websites", "Social media", "Conferences", "Exhibitions", "Media training", "Animation"];

// Two rows that drift in opposite directions and speed up with the scroll.
export default function KineticMarquee() {
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = scrollY, vel = 0, dir = 1, raf = 0;
    const pos = [0, 0];
    const tick = () => {
      const y = scrollY, dy = y - last; last = y;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      vel += (Math.min(40, Math.abs(dy)) - vel) * 0.12;
      rows.current.forEach((el, i) => {
        if (!el) return;
        const half = el.scrollWidth / 2;
        const sign = i === 0 ? -1 : 1;
        pos[i] += sign * dir * (0.6 + vel * 0.5);
        if (pos[i] <= -half) pos[i] += half;
        if (pos[i] > 0) pos[i] -= half;
        el.style.transform = `translate3d(${pos[i]}px,0,0) skewX(${(-sign * dir * Math.min(vel, 20) * 0.4).toFixed(2)}deg)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row1 = verticals.map((v, i) => (
    <span key={v.key} className="km-item"><Dot /><span className={i % 2 ? "km-out" : undefined}>{v.short}</span></span>
  ));
  const row2 = serviceWords.map((w) => <span key={w} className="km-item km-small"><span className="km-plus">+</span>{w}</span>);

  return (
    <div className="km" aria-hidden="true">
      <div className="km-row"><div ref={(el) => { rows.current[0] = el; }} className="km-track">{row1}{row1}{row1}{row1}</div></div>
      <div className="km-row km-row2"><div ref={(el) => { rows.current[1] = el; }} className="km-track">{row2}{row2}</div></div>
    </div>
  );
}
