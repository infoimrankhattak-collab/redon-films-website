"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { verticals } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

const copy =
  "Most organisations juggle a film house, an agency, a PR firm, a designer, a printer, a web developer and an events company. With Redon it is one brief and one team, taking an idea from strategy to screen, to paper, to the room, and measuring it by the impact it makes.";

// Brand statement on bone, with the Media 360 wheel: seven verticals around one red dot.
export default function Manifesto() {
  const sec = useRef<HTMLElement>(null);
  const wheel = useRef<SVGSVGElement>(null);
  const fig = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = text.current!.querySelectorAll(".mf-w");
      gsap.set(words, { opacity: 0.18 });
      gsap.to(words, { opacity: 1, stagger: 1, ease: "none", scrollTrigger: { trigger: text.current, start: "top 80%", end: "bottom 50%", scrub: 0.4 } });
      // Keep each node's letter and label upright while the wheel turns.
      const upright = () => {
        const r = Number(gsap.getProperty(wheel.current, "rotation")) || 0;
        wheel.current?.querySelectorAll(".mf-upright").forEach((g) => g.setAttribute("transform", `rotate(${-r})`));
      };
      gsap.fromTo(wheel.current, { rotation: -50 }, { rotation: 30, ease: "none", transformOrigin: "50% 50%",
        onUpdate: upright,
        scrollTrigger: { trigger: sec.current, start: "top bottom", end: "bottom top", scrub: true } });
      fig.current!.classList.add("is-armed");
      ScrollTrigger.create({ trigger: fig.current, start: "top 75%", once: true, onEnter: () => fig.current!.classList.add("is-in") });
      upright();
      const w = wheel.current;
      return () => w?.querySelectorAll(".mf-upright").forEach((g) => g.removeAttribute("transform"));
    });
    return () => mm.revert();
  }, []);

  const R = 190;
  return (
    <section ref={sec} className="mf" aria-labelledby="mf-h">
      <div className="mf-copy">
        <span className="label">RF / 01 · Who we are</span>
        <h2 id="mf-h" className="mf-h display" data-reveal>Everything media.<br /><span>One creative partner.</span></h2>
        <p ref={text} className="mf-p">{copy.split(" ").map((w, i) => <span key={i} className="mf-w">{w} </span>)}</p>
      </div>

      <figure ref={fig} className="mf-wheel" aria-label="The Media 360 wheel: seven disciplines around one partner">
        <div className="mf-wheel-box">
          <svg viewBox="0 0 500 500" className="mf-wheel-bg" aria-hidden="true">
            <circle cx="250" cy="250" r={R} fill="none" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 6" />
            <circle cx="250" cy="250" r="118" fill="none" stroke="currentColor" strokeOpacity=".15" />
          </svg>
          <svg ref={wheel} viewBox="0 0 500 500" className="mf-wheel-spin" aria-hidden="true">
            {verticals.map((v, i) => {
              const a = (i / verticals.length) * Math.PI * 2 - Math.PI / 2;
              const x = 250 + Math.cos(a) * R, y = 250 + Math.sin(a) * R;
              return (
                <g key={v.key}>
                  <line x1="250" y1="250" x2={x} y2={y} stroke="currentColor" strokeOpacity=".18" />
                  <g transform={`translate(${x} ${y})`}>
                    <g className="mf-node" style={{ transitionDelay: `${i * 0.08}s` }}>
                      <circle r="34" fill="var(--ink)" />
                      <g className="mf-upright">
                        <text textAnchor="middle" dy="-2" className="mf-node-k">{v.key}</text>
                        <text textAnchor="middle" dy="14" className={`mf-node-n${v.short === "Communications" ? " is-long" : ""}`}>{v.short === "Communications" ? "Comms & PR" : v.short}</text>
                      </g>
                    </g>
                  </g>
                </g>
              );
            })}
          </svg>
          <svg viewBox="0 0 500 500" className="mf-wheel-core" aria-hidden="true">
            <circle cx="250" cy="250" r="78" fill="var(--red)" />
            <text x="250" y="244" textAnchor="middle" className="mf-core">Media</text>
            <text x="250" y="280" textAnchor="middle" className="mf-core">360</text>
          </svg>
        </div>
        <figcaption className="label">Seven disciplines · One partner · Zero hand-offs</figcaption>
      </figure>
    </section>
  );
}
