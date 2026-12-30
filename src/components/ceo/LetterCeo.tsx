"use client";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], display: "swap" });

const paras = [
  "Dear friend,",
  "When we started Redon Films, we wanted to make work people remember long after the screen goes dark. Twenty years on, that is still how we measure ourselves.",
  "We have filmed in villages waiting for their first connection, on stages in front of ministers, and in classrooms where young people picked up a camera for the first time.",
  "If you have a story worth telling, we would love to hear it.",
  "Warmly,",
];

// Option 2: a handwritten note that writes itself, line by line, when it comes into view.
export default function LetterCeo() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section className="c2">
      <div ref={ref} className={`c2-paper ${hand.className}${on ? " is-on" : ""}`}>
        <figure className="c2-polaroid">
          <span className="c2-tape" aria-hidden="true" />
          <div className="c2-pic"><Image src="/images/team/imran-k-khattak.webp" alt="Imran Karim Khattak" fill sizes="220px" style={{ objectFit: "cover" }} /></div>
          <figcaption>Imran, Islamabad</figcaption>
        </figure>
        {paras.map((p, n) => <p key={n} style={{ transitionDelay: `${0.3 + n * 0.9}s` }}>{p}</p>)}
        <p className="c2-sign" style={{ transitionDelay: `${0.3 + paras.length * 0.9}s` }}>Imran Karim Khattak</p>
        <svg className="c2-line" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" style={{ animationDelay: `${0.9 + paras.length * 0.9}s` }}>
          <path d="M4 14 C 80 4, 160 18, 296 8" />
        </svg>
        <span className="c2-role">Chief Executive Officer, Redon Films</span>
      </div>
    </section>
  );
}
