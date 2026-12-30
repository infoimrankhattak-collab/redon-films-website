"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// DRAFT MESSAGE: replace with the CEO's own words.
const paras = [
  "When we started Redon Films, we wanted to make work people remember long after the screen goes dark.",
  "That work no longer fits in one medium. A message today needs a strategy, a film, a page, a screen and a room, and most of our clients were stitching those together from five different suppliers.",
  "So we brought them together: filmmakers, strategists, designers, our own press, developers, event producers and trainers, working on one brief as one team.",
  "The tools have changed. The measure hasn't. If people don't feel it, it didn't work.",
];

// An editorial "founder's note" on bone, with the portrait set inside Redon's red dot.
export default function CeoNote() {
  const sec = useRef<HTMLElement>(null);
  const ring = useRef<SVGSVGElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(ring.current, { rotation: 360, duration: 30, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
      gsap.fromTo(dot.current, { scale: 0.82 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sec.current, start: "top bottom", end: "center center", scrub: true } });
      gsap.from(".cn-q-line > span", { yPercent: 110, stagger: 0.12, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".cn-q", start: "top 80%", once: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} id="ceo" className="cn" aria-labelledby="cn-h">
      <div className="cn-bar label">
        <span>RF / 05 · From the CEO</span>
        <span className="hide-sm">A note on why we do all of it</span>
        <span>Islamabad</span>
      </div>

      <div className="cn-grid">
        <div className="cn-left">
          <div ref={dot} className="cn-dot">
            <svg ref={ring} className="cn-ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs><path id="cn-c" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" /></defs>
              <text><textPath href="#cn-c" textLength="574" lengthAdjust="spacing">Imran Karim Khattak · Chief Executive Officer · Redon Films · </textPath></text>
            </svg>
            <div className="cn-photo">
              <Image src="/images/team/imran-k-khattak.webp" alt="Imran Karim Khattak, Chief Executive Officer" fill sizes="(max-width: 900px) 80vw, 34vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
          <div className="cn-id">
            <span className="display">Imran Karim Khattak</span>
            <span>Chief Executive Officer</span>
          </div>
        </div>

        <div className="cn-right">
          <h2 id="cn-h" className="cn-q display">
            <span className="cn-q-line"><span>Attention is</span></span>
            <span className="cn-q-line"><span>a moment.</span></span>
            <span className="cn-q-line cn-red"><span>Feeling stays.</span></span>
          </h2>
          <div className="cn-body">
            {paras.map((p, i) => <p key={i} data-reveal data-delay={i * 0.08}>{p}</p>)}
          </div>
          <div className="cn-sign">
            <span className="serif">Imran Karim Khattak</span>
            <span className="label">CEO, Redon Films</span>
          </div>
        </div>
      </div>
    </section>
  );
}
