"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Draft message: replace with the CEO's own words.
const lines: { text: string; accent?: boolean }[] = [
  { text: "When we started Redon Films, we wanted to make work people remember long after the screen goes dark." },
  { text: "Twenty years on, that is still the only measure we care about." },
  { text: "We have filmed in villages waiting for their first connection, on stages in front of ministers, and in classrooms where young people picked up a camera for the first time." },
  { text: "Attention is a moment.", accent: true },
  { text: "Feeling stays.", accent: true },
];

// "Interview" layout: a documentary lower-third on the portrait, and the message
// lights up word by word as you scroll, like reading along with the speaker.
export default function CeoMessage() {
  const sec = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const tint = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const words = text.current!.querySelectorAll<HTMLElement>(".ceo-w");
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(words, { opacity: 0.16 });
      gsap.timeline({
        scrollTrigger: {
          trigger: text.current, start: "top 75%", end: "bottom 55%", scrub: 0.4,
          onUpdate: (s) => {
            const f = Math.floor(s.progress * 24 * 48);
            if (tc.current) tc.current.textContent = `00:00:${String(Math.floor(f / 24)).padStart(2, "0")}:${String(f % 24).padStart(2, "0")}`;
            if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
          },
        },
      })
        .to(words, { opacity: 1, stagger: 1, duration: 1, ease: "none" }, 0)
        .to(tint.current, { opacity: 0, duration: words.length * 0.6, ease: "none" }, words.length * 0.4);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} id="ceo" aria-labelledby="ceo-h" className="ceo">
      <div className="ceo-head">
        <span className="label" style={{ color: "var(--red)" }}>RF / 06 · A word from the CEO</span>
        <span className="label ceo-take">Interview · Take 01 · <span ref={tc}>00:00:00:00</span></span>
      </div>

      <div className="ceo-grid">
        <div className="ceo-photo-col">
          <figure className="ceo-photo" data-in>
            <Image src="/images/team/imran-k-khattak.webp" alt="Imran Karim Khattak, Chief Executive Officer" fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
            <div ref={tint} className="ceo-tint" aria-hidden="true" />
            <span className="ceo-corner tl" aria-hidden="true" /><span className="ceo-corner tr" aria-hidden="true" />
            <span className="ceo-corner bl" aria-hidden="true" /><span className="ceo-corner br" aria-hidden="true" />
            <span className="ceo-rec label" aria-hidden="true"><span className="rec" /> Rec</span>
            <figcaption className="ceo-third">
              <span className="ceo-third-name display">Imran Karim Khattak</span>
              <span className="ceo-third-role">Chief Executive Officer · Redon Films</span>
            </figcaption>
            <span className="ceo-progress" aria-hidden="true"><span ref={bar} /></span>
          </figure>
        </div>

        <div className="ceo-text-col">
          <h2 id="ceo-h" className="sr-only">A word from the CEO</h2>
          <span aria-hidden="true" className="ceo-quote">&ldquo;</span>
          <div ref={text} className="ceo-text">
            {lines.map((l, i) => (
              <p key={i} className={l.accent ? "ceo-accent" : undefined}>
                {l.text.split(" ").map((w, j) => <span key={j} className="ceo-w">{w} </span>)}
              </p>
            ))}
          </div>
          <div className="ceo-sign">
            <div>
              <span className="ceo-sign-name">Imran Karim Khattak</span>
              <span className="ceo-sign-role">Chief Executive Officer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
