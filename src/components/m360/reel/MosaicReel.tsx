"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { clips } from "./clips";
import { showreel } from "@/content/site";
import { ReelModal, PlayIcon } from "./shared";

// Option 10: the reel as a mosaic, the same language as the team wall. Our projects edge to edge, black and white.
// Hover a tile and that project's own film starts playing in it, silently. Click to watch it with sound.
export default function MosaicReel() {
  const [hot, setHot] = useState<string | null>(null);
  const [film, setFilm] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const enter = (k: string) => { clearTimeout(timer.current); timer.current = setTimeout(() => setHot(k), 350); };
  const leave = () => { clearTimeout(timer.current); setHot(null); };
  return (
    <section className="mr" aria-label="Showreel">
      <ul className="mr-grid">
        {clips.map((c, i) => (
          <li key={c.key} className={`mr-tile mr-t${i}`} onMouseEnter={() => enter(c.key)} onMouseLeave={leave}>
            <button type="button" onClick={() => c.youtubeId && setFilm(c.youtubeId)} disabled={!c.youtubeId} aria-label={c.youtubeId ? `Watch ${c.label}` : c.label}>
              <Image src={c.image} alt={c.alt} fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              {hot === c.key && c.youtubeId && window.matchMedia("(pointer: fine)").matches && (
                <iframe className="rb-frame" tabIndex={-1} aria-hidden="true" title=""
                  src={`https://www.youtube-nocookie.com/embed/${c.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${c.youtubeId}&modestbranding=1&playsinline=1&rel=0&start=20`}
                  allow="autoplay; encrypted-media" />
              )}
              <span className="mr-no label">{String(i + 1).padStart(2, "0")}</span>
              <span className="mr-cap"><span className="label">{c.client}</span><strong className="display">{c.label}</strong></span>
            </button>
          </li>
        ))}
        <li className="mr-tile mr-main">
          <button type="button" onClick={() => setFilm(showreel.youtubeId)} aria-label="Play the showreel with sound">
            <span className="mr-main-in"><span className="label">Showreel 2026</span><strong className="display">Play<br />the reel</strong><span className="mr-dot"><PlayIcon size={22} /></span></span>
          </button>
        </li>
      </ul>
      <ReelModal open={!!film} id={film ?? undefined} onClose={() => setFilm(null)} />
    </section>
  );
}
