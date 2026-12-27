"use client";
import { useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option D: spotlight. A list of names; the one you point at takes the big portrait and bio.
export default function TeamSpotlight({ team }: { team: Person[] }) {
  const [on, setOn] = useState(0);
  const p = team[on];
  return (
    <div className="ts">
      <div className="ts-stage">
        <div className="ts-photo">
          {team.map((x, i) => <div key={x.name} className={`ts-img${i === on ? " is-on" : ""}`}><Portrait p={x} sizes="(max-width: 900px) 100vw, 45vw" /></div>)}
          <span className="ts-count display">{String(on + 1).padStart(2, "0")}<small>/{String(team.length).padStart(2, "0")}</small></span>
        </div>
        <div className="ts-bio">
          <span className="label">{p.role}</span>
          <p>{p.bio}</p>
          <span className="ts-tags label">{p.focus.join(" · ")}</span>
        </div>
      </div>
      <ol className="ts-list">
        {team.map((x, i) => (
          <li key={x.name}>
            <button type="button" className={i === on ? "is-on" : undefined} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <span className="ts-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ts-name display">{x.name}</span>
              <span className="ts-role">{x.role}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
