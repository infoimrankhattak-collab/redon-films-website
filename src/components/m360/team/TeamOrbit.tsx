"use client";
import { useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option G: Media 360 made literal. The crew circles one centre; point at anyone and they take the middle.
export default function TeamOrbit({ team }: { team: Person[] }) {
  const [on, setOn] = useState<number | null>(null);
  const p = on === null ? null : team[on];
  return (
    <div className="ob3">
      <div className={`ob3-ring ${on !== null ? "is-paused" : ""}`} onMouseLeave={() => setOn(null)}>
        <div className="ob3-spin">
          {team.map((m, i) => (
            <button key={m.name} type="button" className={`ob3-node ${on === i ? "is-on" : ""}`} style={{ "--a": `${(360 / team.length) * i}deg` } as React.CSSProperties}
              onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-label={`${m.name}, ${m.role}`}>
              <span className="ob3-face"><Portrait p={m} sizes="120px" /></span>
            </button>
          ))}
        </div>
        <div className="ob3-core" aria-live="polite">
          {p ? (
            <div key={p.name} className="ob3-card">
              <div className="ob3-big"><Portrait p={p} sizes="300px" /></div>
              <h3 className="display ob3-name">{p.name}</h3>
              <p className="ob3-role">{p.role}</p>
            </div>
          ) : (
            <div className="ob3-card">
              <span className="display ob3-count">{team.length}</span>
              <p className="ob3-role">people. One crew.<br />Point at anyone.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
