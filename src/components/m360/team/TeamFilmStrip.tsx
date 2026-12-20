"use client";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option E: the crew as frames on two rolls of 35mm film drifting past. Hover pauses the roll and rings a frame in red grease pencil.
export default function TeamFilmStrip({ team }: { team: Person[] }) {
  const half = Math.ceil(team.length / 2);
  const rolls = [team.slice(0, half), team.slice(half)];
  return (
    <div className="fs">
      {rolls.map((roll, r) => (
        <div key={r} className={`fs-roll ${r ? "is-rev" : ""}`}>
          <div className="fs-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="fs-strip" aria-hidden={copy ? true : undefined}>
                {roll.map((p, i) => {
                  const n = r * half + i + 1;
                  return (
                    <li key={p.name} className="fs-frame" tabIndex={copy ? -1 : 0}>
                      <div className="fs-pic"><Portrait p={p} sizes="280px" /></div>
                      <svg className="fs-ring" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M18 62 C 14 22, 70 8, 112 10 C 168 12, 192 40, 186 70 C 180 104, 120 114, 80 110 C 40 106, 10 92, 22 52 C 30 30, 60 20, 90 18" />
                      </svg>
                      <div className="fs-cap">
                        <span className="fs-no">{String(n).padStart(2, "0")}A</span>
                        <span className="fs-name">{p.name}</span>
                        <span className="fs-role">{p.role}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
