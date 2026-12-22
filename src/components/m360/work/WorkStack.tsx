"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { work, short } from "./data";

// Option A: each project is a full-screen card that slides up over the last one,
// which sinks back and darkens, like a stack of prints.
export default function WorkStack() {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const cards = [...(box.current?.querySelectorAll<HTMLElement>(".wk-sc") ?? [])];
      cards.forEach((c, i) => {
        const next = cards[i + 1], inner = c.firstElementChild as HTMLElement | null;
        if (!inner) return;
        // How far the next card has travelled up over this one, 0 to 1.
        const t = next ? Math.min(1, Math.max(0, (innerHeight - next.getBoundingClientRect().top) / (innerHeight - c.getBoundingClientRect().top))) : 0;
        inner.style.transform = `scale(${1 - t * 0.08})`;
        inner.style.filter = `brightness(${1 - t * 0.6})`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={box} className="wk-stack" aria-label="Selected work">
      {work.map((p, i) => (
        <article key={p.slug} className="wk-sc" style={{ top: `calc(80px + ${i * 22}px)`, zIndex: i + 1 }}>
          <Link href={`/work/${p.slug}`} className="wk-sc-in" data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
            <Image src={p.image} alt={p.imageAlt} fill sizes="100vw" style={{ objectFit: "cover" }} />
            <span className="wk-sc-shade" aria-hidden="true" />
            <span className="wk-sc-top label"><span>{p.code}</span><span>{p.category}</span><span>0{i + 1} / 0{work.length}</span></span>
            <span className="wk-sc-body">
              <span className="label">{p.client}</span>
              <span className="wk-sc-name display">{p.name}</span>
              <span className="wk-sc-sum">{p.summary}</span>
              <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
            </span>
            <span className="wk-sc-cta">View project →</span>
          </Link>
        </article>
      ))}
    </section>
  );
}
