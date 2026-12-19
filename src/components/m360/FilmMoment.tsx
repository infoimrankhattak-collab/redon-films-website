"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// A cinematic beat: a framed still opens out to full screen as you scroll, then plays a real film.
export default function FilmMoment({ image, alt, youtubeId, title }: { image: string; alt: string; youtubeId: string; title: string }) {
  const sec = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.5 } });
      tl.fromTo(".fm-media", { clipPath: "inset(16% 22% 16% 22% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 1 }, 0)
        .fromTo(".fm-media img", { scale: 1.25 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .fromTo(".fm-a", { opacity: 1, y: 0 }, { opacity: 0, y: -60, ease: "none", duration: 0.35 }, 0.05)
        .fromTo(".fm-b", { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: "none", duration: 0.35 }, 0.55);
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <section ref={sec} className="fm" aria-label="Film">
      <div className="fm-stick">
        <div className="fm-media">
          <Image src={image} alt={alt} fill sizes="100vw" style={{ objectFit: "cover" }} />
          <span className="fm-shade" aria-hidden="true" />
        </div>
        <div className="fm-a display" aria-hidden="true">Where it<br />all <span>started.</span></div>
        <div className="fm-b">
          <p className="display fm-big">We make<br />you <span>feel.</span></p>
          <button type="button" className="fm-play" onClick={() => setOpen(true)} data-cursor="view">
            <span aria-hidden="true"><svg width="16" height="16" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg></span>
            Watch {title}
          </button>
        </div>
      </div>
      {open && (
        <div className="fm-modal" role="dialog" aria-modal="true" aria-label={title} data-lenis-prevent onClick={() => setOpen(false)}>
          <button type="button" className="fm-close" aria-label="Close film">×</button>
          <div className="fm-frame" onClick={(e) => e.stopPropagation()}>
            <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`} title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      )}
    </section>
  );
}
