"use client";
import Image from "next/image";
import { useState } from "react";
import { clips } from "./clips";
import { showreel } from "@/content/site";
import { ReelModal, PlayIcon } from "./shared";

// Option 16: words with windows. A big sentence with small moving pictures from our projects set into the line itself.
// Point at a window and it opens wider; click any of them to watch the reel.
const pick = (k: string) => clips.find((c) => c.key === k)!;

function Pill({ k, onPlay }: { k: string; onPlay: (id: string) => void }) {
  const c = pick(k);
  return (
    <button type="button" className="iw-pill" onClick={() => onPlay(c.youtubeId ?? showreel.youtubeId)} aria-label={`Watch ${c.label}`}>
      <Image src={c.image} alt="" fill sizes="240px" style={{ objectFit: "cover" }} />
      <span className="iw-pill-play" aria-hidden="true"><PlayIcon size={14} /></span>
    </button>
  );
}

export default function InlineWords() {
  const [film, setFilm] = useState<string | null>(null);
  return (
    <section className="iw" aria-label="Showreel">
      <span className="label" style={{ color: "var(--red)" }}>Showreel · 2016–2026</span>
      <p className="iw-line display">
        We film <Pill k="connecting-pakistan" onPlay={setFilm} /> villages, stage <Pill k="apt-symposium-2026" onPlay={setFilm} /> summits, print <Pill k="pta-annual-report" onPlay={setFilm} /> the record and tell <Pill k="lasoona-brave" onPlay={setFilm} /> stories that make <Pill k="pakistan-policy-film" onPlay={setFilm} /> you feel.
      </p>
      <button type="button" className="ct2-btn" onClick={() => setFilm(showreel.youtubeId)}><PlayIcon /> Play the full reel</button>
      <ReelModal open={!!film} id={film ?? undefined} onClose={() => setFilm(null)} />
    </section>
  );
}
