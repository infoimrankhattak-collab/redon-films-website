"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { verticals } from "@/content/site";
import VerticalArt from "./VerticalArt";

gsap.registerPlugin(ScrollTrigger);

const ring = "Film · Communications · Design · Print · Digital · Events · Training · ";

// "MEDIA 36●": the red dot from the Redon logo is the zero. It is a window that
// cycles through the seven verticals, with their names turning around it.
export default function Hero360() {
  const sec = useRef<HTMLElement>(null);
  const disc = useRef<HTMLSpanElement>(null);
  const ringEl = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % verticals.length), 2800);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const spin = gsap.to(ringEl.current, { rotation: 360, duration: 40, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      ScrollTrigger.create({
        trigger: sec.current, start: "top top", end: "bottom top",
        onUpdate: (s) => { spin.timeScale(1 + Math.min(12, Math.abs(s.getVelocity()) / 150)); gsap.to(spin, { timeScale: 1, duration: 1.2, overwrite: true }); },
      });
      gsap.to(disc.current, { scale: 1.18, ease: "none", scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".h360-title", { yPercent: -18, ease: "none", scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  const v = verticals[active];

  return (
    <section ref={sec} id="top" className="h360">
      <div className="h360-meta label hero-in" style={{ animationDelay: "1.5s" }}>
        <span>Redon Films · Est. 2016</span>
        <span className="hide-sm">Integrated Media 360 company</span>
        <span>Islamabad / Worldwide</span>
      </div>

      <h1 className="h360-title display">
        <span className="sr-only">Redon Films, Media 360. Ideas to impact.</span>
        <span aria-hidden="true" className="h360-word h360-w1"><span>Media</span></span>
        <span aria-hidden="true" className="h360-word h360-w2">
          <span>36</span>
          <span className="h360-o">
            <svg ref={ringEl} className="h360-ring" viewBox="0 0 200 200">
              <defs><path id="h360-c" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
              <text><textPath href="#h360-c" textLength="548" lengthAdjust="spacing">{ring}</textPath></text>
            </svg>
            <span ref={disc} className="h360-disc">
              {verticals.map((x, i) => (
                <span key={x.key} className={`h360-slide${i === active ? " is-on" : ""}`}><VerticalArt v={x} sizes="30vw" priority={i === 0} /></span>
              ))}
              <span className="h360-disc-tag label">{v.short}</span>
            </span>
          </span>
        </span>
      </h1>

      <div className="h360-foot">
        <div className="h360-lead hero-in" style={{ animationDelay: "1.9s" }}>
          <p className="h360-statement">Ideas to <em>impact.</em></p>
          <p className="h360-sub">An integrated media, creative, communications and production company. Strategy, film, design, our own print press, digital, events and training, under one roof and one team.</p>
          <div className="h360-ctas">
            <Link href="/#capabilities" className="btn btn-red">See what we do</Link>
            <Link href="/contact" className="btn btn-line">Start a project</Link>
          </div>
        </div>
        <ol className="h360-index hero-in" style={{ animationDelay: "2.1s" }} onMouseLeave={() => setPaused(false)}>
          {verticals.map((x, i) => (
            <li key={x.key}>
              <Link href={`/#v-${x.slug}`} className={i === active ? "is-on" : undefined} onMouseEnter={() => { setPaused(true); setActive(i); }} onFocus={() => { setPaused(true); setActive(i); }}>
                <span className="h360-k">{x.key}</span><span>{x.name}</span>
                {i === active && !paused && <span className="h360-bar" aria-hidden="true" key={active} />}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
