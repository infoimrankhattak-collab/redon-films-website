"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clips } from "./clips";
import { showreel } from "@/content/site";
import { ReelModal, PlayIcon } from "./shared";

// Option 14: social-first. The reel as three vertical phone-screen clips side by side, the way people actually watch now.
// Each one is a real project; tap one to watch that film.
export default function Verticals() {
  const picks = clips.filter((c) => c.youtubeId).slice(0, 3);
  const [film, setFilm] = useState<string | null>(null);
  const [vis, setVis] = useState(false);
  const el = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={el} className="vt" aria-label="Showreel">
      <div className="vt-head">
        <span className="label" style={{ color: "var(--red)" }}>Showreel · in reels</span>
        <h2 className="h2">Made for the screen<br /><em>in your hand.</em></h2>
        <button type="button" className="ct2-btn" onClick={() => setFilm(showreel.youtubeId)}><PlayIcon /> Play the full reel</button>
      </div>
      <ul className="vt-row">
        {picks.map((c, i) => (
          <li key={c.key} className={`vt-phone vt-p${i}`}>
            <button type="button" onClick={() => setFilm(c.youtubeId!)} aria-label={`Watch ${c.label}`}>
              <span className="vt-notch" aria-hidden="true" />
              <span className="vt-screen">
                <Image src={c.image} alt={c.alt} fill sizes="300px" style={{ objectFit: "cover" }} />
                {vis && (
                  <iframe className="vt-vid" tabIndex={-1} aria-hidden="true" title=""
                    src={`https://www.youtube-nocookie.com/embed/${c.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${c.youtubeId}&modestbranding=1&playsinline=1&rel=0&start=${15 + i * 10}`}
                    allow="autoplay; encrypted-media" />
                )}
                <span className="vt-ui" aria-hidden="true">
                  <span className="vt-top"><b>Reels</b><span>RF</span></span>
                  <span className="vt-side"><i>♥</i><i>💬</i><i>↗</i></span>
                  <span className="vt-cap"><b>@redonfilms</b><span>{c.label} · {c.client}</span></span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ReelModal open={!!film} id={film ?? undefined} onClose={() => setFilm(null)} />
    </section>
  );
}
