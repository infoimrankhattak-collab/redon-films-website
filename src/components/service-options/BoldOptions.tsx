"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Kicker, pad, photos, pick, verticals } from "./shared";

const bySlug = (s: string) => verticals.find((v) => v.slug === s)!;

// 13. Our studio as a model building. Each discipline has its own room; the chosen one turns red.
// left, top, right, bottom of each room's opening, in % of the picture.
const rooms: [string, number[]][] = [
  ["film", [7.4, 41.84, 55.62, 65.82]], ["communications", [56.71, 41.84, 92.6, 65.82]], ["design", [7.4, 16.47, 35.07, 40.44]],
  ["print", [7.4, 67.21, 55.62, 91.19]], ["digital", [36.16, 16.47, 63.84, 40.44]], ["events", [56.71, 67.21, 92.6, 91.19]], ["training", [64.93, 16.47, 92.6, 40.44]],
];
function Building() {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // Walks from room to room by itself until the visitor takes over.
  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(box.current!);
    const t = setInterval(() => { if (seen) setOn((i) => (i + 1) % rooms.length); }, 2800);
    return () => { clearInterval(t); io.disconnect(); };
  }, [held]);
  const v = bySlug(rooms[on][0]);
  return (
    <section className="so bo-house">
      <header><Kicker /><h2>Seven rooms. <em>One&nbsp;roof.</em></h2></header>
      <div className="bo-house-grid">
        <div ref={box} className="bo-model">
          <Image src="/images/service-options/studio-model.webp" alt="A model of the studio with seven rooms, one for each discipline" width={2000} height={1580} sizes="(max-width: 900px) 100vw, 66vw" />
          {rooms.map(([slug, [l, t, r, b]], i) => (
            <Image key={slug} className={`bo-lit${i === on ? " is-on" : ""}`} src="/images/service-options/studio-model-red.webp" alt="" width={2000} height={1580} sizes="(max-width: 900px) 100vw, 66vw" style={{ clipPath: `inset(${t}% ${100 - r}% ${100 - b}% ${l}%)` }} />
          ))}
          {rooms.map(([slug, [l, t, r, b]], i) => (
            <button key={slug} type="button" aria-label={bySlug(slug).name} aria-pressed={i === on} style={{ left: `${l}%`, top: `${t}%`, width: `${r - l}%`, height: `${b - t}%` }} {...pick(() => { setHeld(true); setOn(i); })} />
          ))}
        </div>
        <div className="bo-room" key={slugKey(on)}>
          <span className="bo-no">{pad(on + 1)}<i>/07</i></span>
          <h3>{v.name}</h3>
          <p className="so-it">{v.line}</p>
          <p className="bo-list">{v.services.join(", ")}</p>
          <Link href="/contact">Discuss your project <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
const slugKey = (i: number) => rooms[i][0];

// 14. Seven giant words, cut out of our own photographs. Every line is exactly as wide as the page.
const lines = [["film", "print"], ["communications"], ["design", "events"], ["digital", "training"]];
const fill: Record<string, string> = {
  film: "url(/images/work/emirates/touchdown.jpg) 50% 60% / cover", print: "url(/images/work/apt/delegate-lanyards.jpg) 50% 55% / cover",
  communications: "url(/images/work/connecting-pakistan/outdoor-session.jpg) 50% 52% / cover", design: "url(/images/work/pta/open3.jpg) 60% 55% / 190%",
  events: "url(/images/work/apt/arch-corridor.jpg) 50% 45% / cover", digital: "linear-gradient(#e50914, #e50914)", training: "url(/images/work/sargodha/cable-making-demo-02.jpg) 50% 55% / cover",
};
function PhotoWords() {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string | null>(null);
  useEffect(() => {
    const el = root.current!;
    // Scale each line until it fills the width. On phones every word is its own line.
    const fit = () => {
      const phone = innerWidth <= 900, w = el.clientWidth;
      el.querySelectorAll<HTMLElement>(phone ? ".bo-w" : ".bo-line").forEach((n) => {
        n.style.fontSize = "100px";
        const kids = phone ? [n] : ([...n.children] as HTMLElement[]);
        const sum = kids.reduce((a, k) => a + k.getBoundingClientRect().width, 0) + (kids.length - 1) * 22;
        n.style.fontSize = `${(100 * w) / sum}px`;
        if (!phone) kids.forEach((k) => { k.style.fontSize = ""; }); else n.parentElement!.style.fontSize = "";
      });
    };
    fit();
    document.fonts.ready.then(fit);
    const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const v = on ? bySlug(on) : null;
  return (
    <section className="so bo-words">
      <Kicker />
      <h2 className="bo-sr">What we do</h2>
      <div ref={root} className={`bo-lines${on ? " has-on" : ""}`} onPointerLeave={(e) => { if (e.pointerType === "mouse") setOn(null); }}>
        {lines.map((l) => (
          <div key={l[0]} className="bo-line">
            {l.map((s) => (
              <button key={s} type="button" className={`bo-w${on === s ? " is-on" : ""}`} aria-pressed={on === s} style={{ "--fill": fill[s] } as CSSProperties} {...pick(() => setOn(s))}>{bySlug(s).short}</button>
            ))}
          </div>
        ))}
      </div>
      <div className="bo-words-foot" key={on ?? "all"}>
        <strong>{v ? v.name : "Seven disciplines, one team."}</strong>
        <p>{v ? v.services.join(", ") : "Every picture here is from our own work. Choose a word to see its services."}</p>
      </div>
    </section>
  );
}

// 15. Seven tall photographs side by side. The chosen one opens wide.
function Panels() {
  const [on, setOn] = useState(0);
  return (
    <section className="so bo-panels">
      <header><Kicker /><h2>Ideas, <em>made real.</em></h2></header>
      <ul>
        {verticals.map((v, i) => {
          const p = photos[v.slug] ?? { src: "/images/service-options/digital-room.webp", alt: "", pos: "50% 50%" };
          return (
            <li key={v.key} className={i === on ? "is-on" : ""}>
              <button type="button" aria-expanded={i === on} aria-label={v.name} {...pick(() => setOn(i))} />
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: "cover", objectPosition: p.pos ?? "50% 50%" }} />
              <span className="bo-side" aria-hidden="true">{v.short}</span>
              <div className="bo-card"><h3>{v.name}</h3><p className="so-it">{v.line}</p><p>{v.services.join(", ")}</p></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export const bold = [
  { name: "Seven rooms, one roof", text: "Redon as a model building, with a room for each discipline. The room you point at turns red and shows its services.", C: Building },
  { name: "Words made of pictures", text: "Seven giant words cut out of your own project photos. Point at a word to see its services.", C: PhotoWords },
  { name: "Opening pictures", text: "Seven tall photos side by side. The one you point at opens wide.", C: Panels },
];
