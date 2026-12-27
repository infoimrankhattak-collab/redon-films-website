"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { clips } from "./clips";
import { ReelModal, PlayIcon } from "./shared";

// Option 9: our edit suite. A programme monitor above a timeline of our real projects. The red playhead runs along the
// timeline and the monitor cuts to whichever project it crosses. Click any clip to watch that film.
const STEP = 3200;
export default function EditSuite() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [film, setFilm] = useState<string | null>(null);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % clips.length), STEP);
    return () => clearInterval(t);
  }, [paused]);
  const c = clips[i];
  const play = (k: number) => { setI(k); const y = clips[k].youtubeId; if (y) setFilm(y); };
  return (
    <section className="es" aria-label="Showreel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="es-bar label"><span>Redon Films · Showreel_2026.prproj</span><span><b className="rec" /> Programme</span></div>
      <div className="es-monitor">
        {clips.map((x, k) => (
          <div key={x.key} className={`es-shot ${k === i ? "is-on" : ""}`} aria-hidden={k !== i}>
            <Image src={x.image} alt={x.alt} fill sizes="(max-width: 900px) 100vw, 80vw" style={{ objectFit: "cover" }} />
          </div>
        ))}
        <span className="es-safe" aria-hidden="true" />
        <div className="es-third" key={c.key}>
          <span className="label">{c.client}</span>
          <strong className="display">{c.label}</strong>
        </div>
        {c.youtubeId && <button type="button" className="es-play" onClick={() => setFilm(c.youtubeId!)}><PlayIcon size={18} /> Watch this film</button>}
        <span className="es-tc label">{`00:00:${String(i * 3).padStart(2, "0")}:00`}</span>
      </div>
      <div className="es-timeline">
        <div className="es-ruler label" aria-hidden="true">{clips.map((_, k) => <span key={k}>{`00:${String(k * 3).padStart(2, "0")}`}</span>)}</div>
        <ol className="es-track">
          {clips.map((x, k) => (
            <li key={x.key} className={k === i ? "is-on" : ""}>
              <button type="button" onClick={() => play(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
                <span className="es-thumb"><Image src={x.image} alt="" fill sizes="200px" style={{ objectFit: "cover" }} /></span>
                <span className="es-name">{x.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <span className="es-head" style={{ left: `calc(${(i + 0.5) * (100 / clips.length)}%)` }} aria-hidden="true" key={paused ? "p" : i} />
        <div className="es-audio" aria-hidden="true">{Array.from({ length: 60 }, (_, k) => <i key={k} style={{ height: `${20 + ((k * 37) % 70)}%` }} />)}</div>
      </div>
      <ReelModal open={!!film} id={film ?? undefined} onClose={() => setFilm(null)} />
    </section>
  );
}
