"use client";
import { useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option F: twelve slim portrait slices side by side. The one you point at opens wide with name, role and bio.
export default function TeamAccordion({ team }: { team: Person[] }) {
  const [on, setOn] = useState(0);
  return (
    <ul className="ac">
      {team.map((p, i) => (
        <li key={p.name} className={`ac-item ${on === i ? "is-on" : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} tabIndex={0} aria-expanded={on === i}>
          <div className="ac-pic"><Portrait p={p} sizes="(max-width: 900px) 100vw, 40vw" /></div>
          <span className="ac-spine display">{p.name.split(" ")[0]}</span>
          <div className="ac-body">
            <span className="ac-no label">{String(i + 1).padStart(2, "0")} / {String(team.length).padStart(2, "0")}</span>
            <h3 className="display ac-name">{p.name}</h3>
            <p className="ac-role">{p.role}</p>
            <p className="ac-bio">{p.bio}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
