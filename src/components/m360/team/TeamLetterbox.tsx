"use client";
import { useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option K: a tall index of names. Point at a row and it opens into a widescreen film frame of that person.
export default function TeamLetterbox({ team }: { team: Person[] }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <ul className="lb" onMouseLeave={() => setOn(null)}>
      {team.map((p, i) => (
        <li key={p.name} className={`lb-row ${on === i ? "is-on" : ""}`}>
          <button type="button" className="lb-btn" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-expanded={on === i}>
            <span className="lb-no label">{String(i + 1).padStart(2, "0")}</span>
            <span className="lb-name display">{p.name}</span>
            <span className="lb-role">{p.role}</span>
          </button>
          <div className="lb-frame" aria-hidden={on !== i}>
            <div className="lb-pic"><Portrait p={p} sizes="100vw" /></div>
            <p className="lb-bio">{p.bio}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
