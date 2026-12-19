"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plates = [
  { c: "#00a3e0", n: "Cyan", x: -1, y: -1 },
  { c: "#e6007e", n: "Magenta", x: 1, y: -1 },
  { c: "#ffe100", n: "Yellow", x: -1, y: 1 },
  { c: "#1a1a1a", n: "Key", x: 1, y: 1 },
];

const kit = [
  ["Heidelberg 4-colour offset", "Long runs of reports, books and collateral, colour-matched sheet after sheet."],
  ["Digital printing", "Short runs, proofs and personalised pieces, fast."],
  ["Finishing line", "UV lamination, spot UV, gum binding, cutting and folding."],
  ["Merchandise & packaging", "Giveaways, custom merchandise and packaging, made to the brand."],
];

const flow = [
  ["Pre-press", "Files checked, colour-managed and imposed."],
  ["Plates", "One plate per colour: cyan, magenta, yellow, black."],
  ["On press", "Heidelberg 4-colour offset, colour-checked through the run."],
  ["Finishing", "UV lamination, spot UV, gum binding, cutting and folding."],
  ["Delivered", "Packed and delivered, ready for the launch."],
];

const why = [
  ["Colour you approved", "We proof and print on the same floor, so what you signed off is what you get."],
  ["Faster turnaround", "No queue at someone else's press. Design changes reach the plate the same day."],
  ["Documents stay in-house", "Reports and confidential material never leave our hands before launch."],
  ["One accountable partner", "The team that designed it prints it, so nothing gets lost in a hand-off."],
];

// The in-house press: four colour plates slide into register as you scroll.
export default function PressFeature() {
  const sec = useRef<HTMLElement>(null);
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: art.current, start: "top 85%", end: "center 45%", scrub: 0.6 } });
      plates.forEach((p, i) => tl.from(`.pf-plate-${i}`, { xPercent: p.x * 45, yPercent: p.y * 45, opacity: 0, ease: "none" }, 0));
      tl.from(".pf-reg", { opacity: 0, scale: 0.6, ease: "none" }, 0.6);
      [3, 6, 9].forEach((r, i) => gsap.fromTo(`.pf-sheet.s${i + 1}`, { rotation: 0 }, { rotation: r, ease: "none", scrollTrigger: { trigger: art.current, start: "top 90%", end: "center 40%", scrub: 0.6 } }));
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} id="print" className="pf" aria-labelledby="pf-h">
      <div className="pf-top">
        <div className="pf-copy">
          <span className="label">RF / 03 · Printed in-house</span>
          <h2 id="pf-h" className="pf-h display" data-reveal>We own<br />the <span>press.</span></h2>
          <p className="pf-p">Most agencies design and then send the job out. Our Heidelberg 4-colour offset press and finishing facilities sit in our own building, so annual reports, publications, campaign material and merchandise go from screen to finished piece under one roof.</p>
          <ul className="pf-kit">
            {kit.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ul>
        </div>

        <div className="pf-art-wrap">
        <span className="pf-sheet s1" aria-hidden="true" /><span className="pf-sheet s2" aria-hidden="true" /><span className="pf-sheet s3" aria-hidden="true" />
        <div ref={art} className="pf-art" aria-hidden="true">
          <span className="pf-crop tl" /><span className="pf-crop tr" /><span className="pf-crop bl" /><span className="pf-crop br" />
          <div className="pf-plates">
            {plates.map((p, i) => <span key={p.n} className={`pf-plate pf-plate-${i}`} style={{ background: p.c }}><i>{p.n}</i></span>)}
            <svg className="pf-reg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="#1a1a1a" strokeWidth="1.5" /><path d="M20 2v36M2 20h36" stroke="#1a1a1a" strokeWidth="1.5" /></svg>
          </div>
          <div className="pf-bar">
            {["#00a3e0", "#e6007e", "#ffe100", "#1a1a1a", "#7fd1ef", "#f27fbe", "#fff07f", "#8c8c8c", "#dd4738"].map((c, i) => <b key={i} style={{ background: c }} />)}
          </div>
          <span className="pf-slug label">Redon Films · Heidelberg 4/C offset · Four plates, one sheet</span>
        </div>
        </div>
      </div>

      <div className="pf-giant" aria-hidden="true"><span>Heidelberg · 4-colour offset · Spot UV · Gum binding · UV lamination · </span><span>Heidelberg · 4-colour offset · Spot UV · Gum binding · UV lamination · </span></div>

      <ol className="pf-flow">
        {flow.map(([t, d], i) => (
          <li key={t} data-reveal data-delay={i * 0.07}>
            <span className="pf-flow-n display">{i + 1}</span>
            <strong>{t}</strong>
            <span>{d}</span>
          </li>
        ))}
      </ol>

      <ul className="pf-why">
        {why.map(([t, d], i) => (
          <li key={t} data-reveal data-delay={i * 0.08}>
            <span className="pf-n">0{i + 1}</span>
            <strong>{t}</strong>
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
