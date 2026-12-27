"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Full-bleed project opener: the picture settles and the title drifts up as you scroll.
export default function ProjectHero({ image, alt, client, title, code }: { image: string; alt: string; client: string; title: string; code: string }) {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: sec.current, start: "top top", end: "bottom top", scrub: true };
      gsap.fromTo(".ph-img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: st });
      gsap.to(".ph-text", { yPercent: -40, opacity: 0, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={sec} className="ph">
      <div className="ph-img"><Image src={image} alt={alt} fill priority sizes="100vw" style={{ objectFit: "cover" }} /></div>
      <span className="ph-shade" aria-hidden="true" />
      <div className="ph-text">
        <span className="label"><b>{code}</b>{client}</span>
        <h1 className="ph-title display">{title}</h1>
      </div>
      <span className="ph-scroll label" aria-hidden="true">Scroll</span>
    </section>
  );
}
