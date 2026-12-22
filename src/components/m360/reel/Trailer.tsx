"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { clips } from "./clips";
import { ReelModal, PlayIcon } from "./shared";

// Option 12: a trailer made from our work. Full-screen frames from each project drift slowly (Ken Burns) and cut every few
// seconds, with story-style progress bars along the top. Tap the sides to skip; each frame can open its own film.
const DUR = 5000;
export default function Trailer() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [film, setFilm] = useState<{ id?: string; title: string } | null>(null);
  useEffect(() => {
    if (paused || film) return;
    const t = setTimeout(() => setI((x) => (x + 1) % clips.length), DUR);
    return () => clearTimeout(t);
  }, [i, paused, film]);
  const c = clips[i];
  return (
    <section className={`trl ${paused ? "is-paused" : ""}`} aria-label="Showreel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {clips.map((x, k) => (
        <div key={x.key + (k === i ? i : "")} className={`tr-shot ${k === i ? "is-on" : ""}`} aria-hidden={k !== i}>
          <Image src={x.image} alt={x.alt} fill sizes="100vw" style={{ objectFit: "cover" }} />
        </div>
      ))}
      <span className="tr-shade" aria-hidden="true" />
      <div className="tr-bars" aria-hidden="true">
        {clips.map((x, k) => <span key={x.key} className={k < i ? "is-done" : k === i ? "is-on" : ""}><i key={k === i ? `on${i}` : "off"} style={{ animationDuration: `${DUR}ms` }} /></span>)}
      </div>
      <button type="button" className="tr-nav l" onClick={() => setI((i - 1 + clips.length) % clips.length)} aria-label="Previous" />
      <button type="button" className="tr-nav r" onClick={() => setI((i + 1) % clips.length)} aria-label="Next" />
      <div className="tr-copy" key={c.key}>
        <span className="label">Showreel · {String(i + 1).padStart(2, "0")} of {String(clips.length).padStart(2, "0")}</span>
        <h2 className="display tr-h">{c.label}</h2>
        <p>{c.line}</p>
        <div className="tr-btns">
          <button type="button" className="ct2-btn" onClick={() => setFilm({ title: "Redon Films showreel" })}><PlayIcon /> Play the full reel</button>
          {c.youtubeId && <button type="button" className="tr-ghost" onClick={() => setFilm({ id: c.youtubeId, title: c.label })}>Watch this film</button>}
        </div>
      </div>
      <ReelModal open={!!film} id={film?.id} title={film?.title} onClose={() => setFilm(null)} />
    </section>
  );
}
