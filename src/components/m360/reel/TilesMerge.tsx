"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, showreel } from "@/content/site";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

gsap.registerPlugin(ScrollTrigger);

// Option 8: our real projects first. Stills from the work sit around the reel; as you scroll they slide away and the reel grows into the full reel.
export default function TilesMerge() {
  const sec = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.to(".tmg-side.l1", { xPercent: -140, opacity: 0, ease: "power2.in" }, 0)
        .to(".tmg-side.l2", { xPercent: -140, yPercent: 30, opacity: 0, ease: "power2.in" }, 0)
        .to(".tmg-side.r1", { xPercent: 140, opacity: 0, ease: "power2.in" }, 0)
        .to(".tmg-side.r2", { xPercent: 140, yPercent: 30, opacity: 0, ease: "power2.in" }, 0)
        .fromTo(".tmg-main", { width: () => (window.innerWidth < 700 ? "72vw" : "34vw"), height: "40svh", borderRadius: 10 }, { width: "100vw", height: "100svh", borderRadius: 0, ease: "power2.inOut" }, 0)
        .fromTo(".tmg-title", { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0)
        .fromTo(".tmg-end", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2 }, 0.8);
    }, sec);
    return () => ctx.revert();
  }, []);
  const side = projects.filter((p) => p.image !== showreel.poster).slice(0, 4);
  return (
    <section ref={sec} className="tmg" aria-label="Showreel">
      <div className="tmg-stick">
        <p className="tmg-title label">Our work, in one reel</p>
        {side.map((p, i) => (
          <div key={p.slug} className={`tmg-side ${["l1", "l2", "r1", "r2"][i]}`}>
            <Image src={p.image} alt="" fill sizes="25vw" style={{ objectFit: "cover" }} />
            <span className="label">{p.client}</span>
          </div>
        ))}
        <div className="tmg-main"><ReelBg /><span className="tmg-shade" aria-hidden="true" /></div>
        <div className="tmg-end">
          <h2 className="display tmg-h">Showreel</h2>
          <button type="button" className="ct2-btn" onClick={() => setOpen(true)} data-cursor="view"><PlayIcon /> Watch with sound</button>
        </div>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
