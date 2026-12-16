"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reel } from "./reel";

gsap.registerPlugin(ScrollTrigger);

const subs = ["[ quiet wind, a village wakes ]", "We make you feel.", "Stories for brands, governments and development partners.", "Film. Culture. Impact."];
const ratios = ["2.39 : 1", "1.85 : 1", "16 : 9", "Full frame"];

// Option E: cinema letterbox bars open as you scroll, while subtitles tell the story.
export default function LetterboxHero() {
  const sec = useRef<HTMLElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const bot = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.5,
      onUpdate: (s) => {
        const w = innerWidth, h = innerHeight;
        const aspect = gsap.utils.interpolate(2.39, w / h, gsap.parseEase("power2.inOut")(s.progress));
        const bar = Math.max(0, (h - w / aspect) / 2);
        gsap.set([top.current, bot.current], { height: bar });
        setStep(Math.min(subs.length - 1, Math.floor(s.progress * subs.length)));
      },
      onRefresh: (s) => {
        const w = innerWidth, h = innerHeight;
        const aspect = gsap.utils.interpolate(2.39, w / h, s.progress);
        gsap.set([top.current, bot.current], { height: Math.max(0, (h - w / aspect) / 2) });
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={sec} className="optE">
      <div className="opt-stick">
        {reel.slice(0, subs.length).map((r, i) => (
          <div key={r.src} className={`opt-still optE-still${i === step ? " is-on" : ""}`}><Image src={r.src} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} /></div>
        ))}
        <div ref={top} className="optE-bar top"><span className="label">Redon Films presents</span><span className="label">{ratios[step]}</span></div>
        <div ref={bot} className="optE-bar bottom" />
        <p key={step} className={`optE-sub${step === 1 ? " is-big" : ""}`}>{subs[step]}</p>
        <div className="opt-hud"><span><span className="rec opt-dot" /> {reel[step].tag}</span><span>Scroll to open the frame ↓</span></div>
      </div>
    </section>
  );
}
