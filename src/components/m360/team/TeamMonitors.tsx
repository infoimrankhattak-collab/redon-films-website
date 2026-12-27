import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option P: a broadcast monitor wall. Every screen idles in static; point at one and it switches on, live, with a news-style name strip.
export default function TeamMonitors({ team }: { team: Person[] }) {
  return (
    <ul className="mw">
      {team.map((p, i) => (
        <li key={p.name} className="mw-tv" tabIndex={0}>
          <div className="mw-screen">
            <div className="mw-pic"><Portrait p={p} sizes="(max-width: 700px) 50vw, 25vw" /></div>
            <span className="mw-noise" aria-hidden="true" />
            <span className="mw-lines" aria-hidden="true" />
            <span className="mw-ch label" aria-hidden="true">CH {String(i + 1).padStart(2, "0")}</span>
            <span className="mw-live label" aria-hidden="true">● Live</span>
            <div className="mw-third">
              <span className="display mw-name">{p.name}</span>
              <span className="mw-role">{p.role}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
