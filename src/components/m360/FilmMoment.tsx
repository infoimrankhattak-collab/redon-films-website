"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// SHOWREEL: a framed reel, already playing silently, opens out to full screen as you scroll
// while "Show" and "reel" slide apart. Press play to watch it with sound.
export default function FilmMoment({ image, alt, youtubeId }: { image: string; alt: string; youtubeId: string }) {
  const sec = useRef<HTMLElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [bg, setBg] = useState(false);

  useEffect(() => {
    // Only start the silent background reel when the section is near the screen.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setBg(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(sec.current!);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec.current, start: "top top", end: "bottom bottom", scrub: 0.5,
          onUpdate: (s) => {
            const f = Math.floor(s.progress * 24 * 60);
            if (tc.current) tc.current.textContent = `00:00:${String(Math.floor(f / 24)).padStart(2, "0")}:${String(f % 24).padStart(2, "0")}`;
          },
        },
      });
      const vertical = window.matchMedia("(max-width: 900px)").matches;
      tl.fromTo(".fm-media", { clipPath: "inset(22% 30% 22% 30% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 1 }, 0)
        .fromTo(".fm-l", { xPercent: 0, yPercent: 0 }, { [vertical ? "yPercent" : "xPercent"]: vertical ? -200 : -120, ease: "none", duration: 0.8 }, 0)
        .fromTo(".fm-r", { xPercent: 0, yPercent: 0 }, { [vertical ? "yPercent" : "xPercent"]: vertical ? 200 : 120, ease: "none", duration: 0.8 }, 0)
        .fromTo(".fm-cta", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ease: "back.out(1.6)", duration: 0.3 }, 0.65);
    });
    return () => { io.disconnect(); mm.revert(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <section ref={sec} id="showreel" className="fm" aria-label="Showreel">
      <div className="fm-stick">
        <div className="fm-media">
          <Image src={image} alt={alt} fill sizes="100vw" style={{ objectFit: "cover" }} />
          {bg && !open && (
            <iframe className="fm-bg" tabIndex={-1} aria-hidden="true" title=""
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${youtubeId}&modestbranding=1&playsinline=1&rel=0&disablekb=1&iv_load_policy=3`}
              allow="autoplay; encrypted-media" />
          )}
          <span className="fm-shade" aria-hidden="true" />
        </div>

        <div className="fm-hud label" aria-hidden="true">
          <span><b className="rec" /> Showreel · Redon Films</span>
          <span ref={tc}>00:00:00:00</span>
        </div>
        <h2 className="fm-word display" aria-label="Showreel">
          <span className="fm-l" aria-hidden="true">Show</span>
          <span className="fm-r" aria-hidden="true">reel</span>
        </h2>

        <button type="button" className="fm-cta" onClick={() => setOpen(true)} data-cursor="view" aria-label="Play the showreel with sound">
          <span className="fm-cta-ring" aria-hidden="true">
            <svg viewBox="0 0 200 200"><defs><path id="fm-c" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
              <text><textPath href="#fm-c" textLength="490" lengthAdjust="spacing">Play the reel · Play the reel · Play the reel · </textPath></text></svg>
          </span>
          <span className="fm-cta-dot" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg></span>
        </button>
        <p className="fm-sub label" aria-hidden="true">Film · Communications · Design · Print · Digital · Events · Training</p>
      </div>

      {open && (
        <div className="fm-modal" role="dialog" aria-modal="true" aria-label="Showreel" data-lenis-prevent onClick={() => setOpen(false)}>
          <button type="button" className="fm-close" aria-label="Close showreel">×</button>
          <div className="fm-frame" onClick={(e) => e.stopPropagation()}>
            <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`} title="Redon Films showreel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      )}
    </section>
  );
}
