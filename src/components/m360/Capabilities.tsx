"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { verticals } from "@/content/site";
import { DISCIPLINE } from "@/lib/sections";

const bySlug = (slug: string) => verticals.find((v) => v.slug === slug)!;
const lines = [["film", "print"], ["communications"], ["design", "events"], ["digital", "training"]];
// Our own project photograph inside each word. Digital has none yet, so it is plain red.
const fill: Record<string, string> = {
  film: "url(/images/services/film.webp) 50% 60% / cover",
  print: "url(/images/services/print.webp) 50% 55% / cover",
  communications: "url(/images/services/communications.webp) 50% 52% / cover",
  design: "url(/images/services/design.webp) 50% 50% / cover",
  events: "url(/images/services/events.webp) 50% 45% / cover",
  digital: "linear-gradient(#e50914, #e50914)",
  training: "url(/images/services/training.webp) 50% 55% / cover",
};

// RF / 02 · What we do. Seven giant words cut out of our project photos.
// Choosing a word fades the others and shows its services in the strip at the bottom.
export default function Capabilities() {
  const words = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string | null>(null);

  // Scale each line until it fills the width. On phones every word is its own line.
  useEffect(() => {
    const el = words.current!;
    const fit = () => {
      const phone = matchMedia("(max-width: 900px)").matches, w = el.clientWidth;
      const all = [...el.querySelectorAll<HTMLElement>(".wd-line, .wd-w")];
      all.forEach((n) => { n.style.fontSize = ""; });
      all.filter((n) => n.classList.contains(phone ? "wd-w" : "wd-line")).forEach((n) => {
        n.style.fontSize = "100px";
        const parts = phone ? [n] : ([...n.children] as HTMLElement[]);
        const sum = parts.reduce((a, k) => a + k.getBoundingClientRect().width, 0) + (parts.length - 1) * 22;
        n.style.fontSize = `${(100 * w) / sum}px`;
      });
    };
    fit();
    document.fonts.ready.then(fit);
    let last = el.clientWidth;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== last) { last = el.clientWidth; fit(); } });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A link to one discipline, such as "In-house print" in the menu, chooses its word.
  useEffect(() => {
    const show = (slug: string) => { if (fill[slug]) setOn(slug); };
    const open = (e: Event) => show((e as CustomEvent<string>).detail);
    window.addEventListener(DISCIPLINE, open);
    // A page opened straight at /#v-print can send the event before this is listening.
    const t = setTimeout(() => show(location.hash.replace("#v-", "")), 0);
    return () => { clearTimeout(t); window.removeEventListener(DISCIPLINE, open); };
  }, []);

  const v = on ? bySlug(on) : null;
  return (
    <section id="capabilities" className="wd" aria-labelledby="wd-h" onPointerLeave={(e) => { if (e.pointerType === "mouse") setOn(null); }}>
      <span className="wd-kicker">RF / 02 <i aria-hidden="true" /> What we do</span>
      <h2 id="wd-h" className="wd-sr">What we do</h2>
      {verticals.map((x) => <span key={x.slug} id={`v-${x.slug}`} className="wd-anchor" />)}
      <div ref={words} className={on ? "has-on" : undefined}>
        {lines.map((l) => (
          <div key={l[0]} className="wd-line">
            {l.map((s) => (
              <button
                key={s} type="button" className={`wd-w${on === s ? " is-on" : ""}`} aria-pressed={on === s}
                style={{ "--fill": fill[s] } as CSSProperties}
                onClick={() => setOn(s)}
                // Only when the mouse itself moves, not when the page scrolls underneath it.
                onPointerMove={(e: PointerEvent) => { if (on !== s && e.pointerType === "mouse" && (e.movementX || e.movementY)) setOn(s); }}
              >{bySlug(s).short}</button>
            ))}
          </div>
        ))}
      </div>
      <div className="wd-foot" aria-live="polite">
        <div key={on ?? "all"}>
          <strong>{v ? v.name : "Seven disciplines, one team."}</strong>
          <p>{v ? v.services.join(", ") : "Choose a word to see its services."}</p>
          <Link href="/contact">Discuss your project <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
