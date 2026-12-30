"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const frames = [
  { n: "01", k: "Why we started", big: "Stories should move people.", line: "Redon Films began with one belief: a true story, told with care, can change how people see the world." },
  { n: "02", k: "What we believe", big: "Feeling is the message.", line: "Facts inform. Feeling persuades. Every frame, page and stage we make is built to be felt." },
  { n: "03", k: "What we promise", big: "Your story, carried all the way.", line: "From the first idea to the final screening, one team stays with you: film, design and events under one roof." },
];

// Option 3: three big statements slide past as you scroll, signed off by the CEO.
export default function FramesCeo() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(track.current, {
        x: () => -(track.current!.scrollWidth - innerWidth), ease: "none",
        scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={sec} className="c3">
      <div className="c3-stick">
        <div ref={track} className="c3-track">
          <div className="c3-intro">
            <div className="c3-face"><Image src="/images/team/imran-k-khattak.webp" alt="Imran Karim Khattak" fill sizes="200px" style={{ objectFit: "cover" }} /></div>
            <span className="label" style={{ color: "var(--red)" }}>A word from the CEO</span>
            <h3 className="display c3-why">Why Redon<br />exists.</h3>
            <span className="c3-by">Imran Karim Khattak · Chief Executive Officer</span>
          </div>
          {frames.map((f) => (
            <article key={f.n} className="c3-card">
              <span className="c3-n display">{f.n}</span>
              <span className="label">{f.k}</span>
              <h4 className="c3-big">{f.big}</h4>
              <p>{f.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
