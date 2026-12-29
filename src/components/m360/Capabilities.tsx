"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { verticals } from "@/content/site";
import { DISCIPLINE } from "@/lib/sections";

// Our own 3D model, rendered twice: all rooms white, and all rooms red. Both pictures line up exactly.
// left, top, right, bottom of each room's opening, in % of the picture.
const rooms: [string, [number, number, number, number]][] = [
  ["film", [7.4, 41.84, 55.62, 65.82]], ["communications", [56.71, 41.84, 92.6, 65.82]], ["design", [7.4, 16.47, 35.07, 40.44]],
  ["print", [7.4, 67.21, 55.62, 91.19]], ["digital", [36.16, 16.47, 63.84, 40.44]], ["events", [56.71, 67.21, 92.6, 91.19]], ["training", [64.93, 16.47, 92.6, 40.44]],
];
const SIZES = "(max-width: 900px) 104vw, 66vw";

// RF / 02 · What we do. Redon as a model building with a room for each discipline.
// The chosen room turns red and its services show beside it (below it on phones).
export default function Capabilities() {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const model = useRef<HTMLDivElement>(null);
  const choose = (i: number) => { setHeld(true); setOn(i); };

  // Walks from room to room by itself until the visitor chooses one.
  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(model.current!);
    const t = setInterval(() => { if (seen) setOn((i) => (i + 1) % rooms.length); }, 3200);
    return () => { clearInterval(t); io.disconnect(); };
  }, [held]);

  // A link to one discipline, such as "In-house print" in the menu, opens its room.
  useEffect(() => {
    const show = (slug: string) => {
      const i = rooms.findIndex(([s]) => s === slug);
      if (i >= 0) choose(i);
    };
    const open = (e: Event) => show((e as CustomEvent<string>).detail);
    window.addEventListener(DISCIPLINE, open);
    // A page opened straight at /#v-print can send the event before this is listening.
    const t = setTimeout(() => show(location.hash.replace("#v-", "")), 0);
    return () => { clearTimeout(t); window.removeEventListener(DISCIPLINE, open); };
  }, []);

  const v = verticals.find((x) => x.slug === rooms[on][0])!;
  return (
    <section id="capabilities" className="rm" aria-labelledby="rm-h">
      <header>
        <span className="rm-kicker">RF / 02 <i aria-hidden="true" /> What we do</span>
        <h2 id="rm-h" data-reveal>Seven rooms. <em>One&nbsp;roof.</em></h2>
      </header>
      {rooms.map(([slug]) => <span key={slug} id={`v-${slug}`} className="rm-anchor" />)}
      <div className="rm-grid">
        <div ref={model} className="rm-model">
          <Image src="/images/studio/rooms.webp" alt="A model of the studio with seven rooms, one for each discipline" width={2000} height={1580} sizes={SIZES} />
          {rooms.map(([slug, [l, t, r, b]], i) => (
            <Image key={slug} className={`rm-lit${i === on ? " is-on" : ""}`} src="/images/studio/rooms-red.webp" alt="" width={2000} height={1580} sizes={SIZES} style={{ clipPath: `inset(${t}% ${100 - r}% ${100 - b}% ${l}%)` }} />
          ))}
          {rooms.map(([slug, [l, t, r, b]], i) => (
            <button
              key={slug} type="button" aria-label={verticals.find((x) => x.slug === slug)!.name} aria-pressed={i === on}
              style={{ left: `${l}%`, top: `${t}%`, width: `${r - l}%`, height: `${b - t}%` }}
              onClick={() => choose(i)}
              // Only when the mouse itself moves, not when the page scrolls underneath it.
              onPointerMove={(e: PointerEvent) => { if (i !== on && e.pointerType === "mouse" && (e.movementX || e.movementY)) choose(i); }}
            />
          ))}
        </div>
        <div className="rm-room" key={v.slug}>
          <span className="rm-no">0{on + 1}<i>/07</i></span>
          <h3>{v.name}</h3>
          <p className="rm-line">{v.line}</p>
          <p className="rm-list">{v.services.join(", ")}</p>
          {v.slug === "print" && <p className="rm-note">Printed in-house on our own Heidelberg 4-colour offset press.</p>}
          <div className="rm-links"><Link href="/contact">Discuss your project <span aria-hidden="true">→</span></Link><Link href="/work">See the work</Link></div>
        </div>
      </div>
      <p className="rm-hint"><span>Point at a room</span><span>Tap a room</span> to see what we do there.</p>
    </section>
  );
}
