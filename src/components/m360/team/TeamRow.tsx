"use client";
import { useRef } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option B: a streaming-style row. Poster cards slide sideways; hovering one lifts it and shows the bio.
export default function TeamRow({ team }: { team: Person[] }) {
  const row = useRef<HTMLUListElement>(null);
  const go = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="tr">
      <div className="tr-head">
        <h3 className="tr-title">The crew <span>· {team.length} people</span></h3>
        <div className="tr-nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <button type="button" onClick={() => go(1)} aria-label="Next">›</button>
        </div>
      </div>
      <ul ref={row} className="tr-row" data-lenis-prevent>
        {team.map((p, i) => (
          <li key={p.name} className="tr-card">
            <div className="tr-poster">
              <Portrait p={p} sizes="260px" />
              <span className="tr-n display">{i + 1}</span>
              <div className="tr-info">
                <strong>{p.name}</strong>
                <span className="tr-role">{p.role}</span>
                <p>{p.bio}</p>
                <span className="tr-tags">{p.focus.join(" · ")}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
