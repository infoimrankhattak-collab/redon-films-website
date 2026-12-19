"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps, verticals } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

const nameOf = (k: string) => verticals.find((v) => v.key === k)?.short ?? k;

// Ideas to Impact: on desktop the seven steps run sideways while the section is pinned.
export default function Process360() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => track.current!.scrollWidth - track.current!.clientWidth;
      gsap.timeline({
        scrollTrigger: { trigger: sec.current, start: "top top", end: () => "+=" + dist(), pin: true, pinSpacing: true, scrub: 0.6, invalidateOnRefresh: true },
      })
        .to(track.current, { x: () => -dist(), ease: "none" }, 0)
        .fromTo(bar.current, { scaleX: 0.08 }, { scaleX: 1, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} id="process" className="pr" aria-labelledby="pr-h">
      <div className="pr-head">
        <div>
          <span className="label" style={{ color: "var(--red)" }}>RF / 04 · How it works</span>
          <h2 id="pr-h" className="h2">From ideas<br /><em>to impact.</em></h2>
        </div>
        <p>One brief moves through seven stages without changing hands. You talk to one team the whole way.</p>
      </div>
      <div className="pr-line" aria-hidden="true"><span ref={bar} /></div>
      <ol ref={track} className="pr-track">
        {steps.map((s) => (
          <li key={s.n} className="pr-step">
            <span className="pr-n display">{s.n}</span>
            <span className="pr-dot" aria-hidden="true" />
            <h3 className="pr-name display">{s.name}</h3>
            <p>{s.text}</p>
            <span className="pr-uses label">{s.uses.map((k) => `${k} · ${nameOf(k)}`).join("   ")}</span>
          </li>
        ))}
        <li className="pr-step pr-end">
          <span className="pr-n display">∞</span>
          <span className="pr-dot" aria-hidden="true" />
          <h3 className="pr-name display">Impact</h3>
          <p>People feel it, remember it and act on it. Then we measure what changed, and start again.</p>
        </li>
      </ol>
    </section>
  );
}
