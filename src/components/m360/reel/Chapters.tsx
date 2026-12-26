"use client";
import { useState } from "react";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

// Option 7: an editorial layout. The reel sits in a clean 16:9 frame beside a chapter list; click a chapter to watch from that moment.
// Chapter times are placeholders until the real reel is in.
const chapters = [
  { t: 0, n: "Opening", d: "Ten years in ten seconds" },
  { t: 12, n: "Films", d: "Documentaries from Lasbela to Swat" },
  { t: 40, n: "Communications", d: "Campaigns that changed minds" },
  { t: 62, n: "Events", d: "APT Symposium and national stages" },
  { t: 85, n: "Design & print", d: "Reports, identities, off our own press" },
  { t: 105, n: "The people", d: "The crew behind it" },
];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function Chapters() {
  const [start, setStart] = useState<number | null>(null);
  return (
    <section className="chp" aria-label="Showreel">
      <div className="chp-head">
        <span className="label" style={{ color: "var(--red)" }}>Showreel · 2:00</span>
        <h2 className="h2">Ten years,<br /><em>two minutes.</em></h2>
      </div>
      <div className="chp-grid">
        <button type="button" className="chp-frame" onClick={() => setStart(0)} aria-label="Play the showreel with sound">
          <ReelBg />
          <span className="chp-btn" aria-hidden="true"><PlayIcon size={26} /></span>
        </button>
        <ol className="chp-list">
          {chapters.map((c) => (
            <li key={c.n}>
              <button type="button" onClick={() => setStart(c.t)}>
                <span className="chp-t">{mmss(c.t)}</span>
                <span className="chp-n display">{c.n}</span>
                <span className="chp-d">{c.d}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <ReelModal open={start !== null} start={start ?? 0} onClose={() => setStart(null)} />
    </section>
  );
}
