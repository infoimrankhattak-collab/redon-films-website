"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { reel } from "./reel";

const words = ["feel.", "cry.", "laugh.", "think.", "care.", "act."];

// Option C: the last word keeps changing, and a spotlight follows the cursor.
export default function FeelHero() {
  const [i, setI] = useState(0);
  const sec = useRef<HTMLElement>(null);
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    const m = { x: innerWidth * 0.6, y: innerHeight * 0.5, tx: innerWidth * 0.6, ty: innerHeight * 0.5 };
    let raf = 0;
    const move = (e: MouseEvent) => { const r = sec.current!.getBoundingClientRect(); m.tx = e.clientX - r.left; m.ty = e.clientY - r.top; };
    const tick = () => {
      m.x += (m.tx - m.x) * 0.1; m.y += (m.ty - m.y) * 0.1;
      light.current?.style.setProperty("--x", `${m.x}px`);
      light.current?.style.setProperty("--y", `${m.y}px`);
      raf = requestAnimationFrame(tick);
    };
    const el = sec.current!;
    el.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => { clearInterval(id); cancelAnimationFrame(raf); el.removeEventListener("mousemove", move); };
  }, []);

  return (
    <section ref={sec} className="optC">
      {reel.map((r, n) => (
        <div key={r.src} className={`opt-still optC-still${n === i % reel.length ? " is-on" : ""}`}><Image src={r.src} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} /></div>
      ))}
      <div ref={light} className="optC-light" aria-hidden="true">
        {reel.map((r, n) => (
          <div key={r.src} className={`opt-still${n === i % reel.length ? " is-on" : ""}`}><Image src={r.src} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} /></div>
        ))}
      </div>
      <div className="optC-copy">
        <h2 className="display optC-title">
          We make you
          <span className="optC-word" aria-live="polite">
            {words.map((w, n) => <em key={w} className={n === i ? "is-on" : n === (i - 1 + words.length) % words.length ? "is-out" : ""}>{w}</em>)}
          </span>
        </h2>
        <p className="optC-sub">Now showing · {reel[i % reel.length].tag}</p>
      </div>
    </section>
  );
}
