import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option H: every person is a clapperboard. Hover or tap and the slate flips to their scene: role, take and bio.
export default function TeamSlates({ team }: { team: Person[] }) {
  return (
    <ul className="sl">
      {team.map((p, i) => (
        <li key={p.name} className="sl-card" tabIndex={0}>
          <div className="sl-inner">
            <div className="sl-front">
              <div className="sl-clap" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
              <div className="sl-pic"><Portrait p={p} sizes="(max-width: 700px) 50vw, 25vw" /></div>
              <div className="sl-board">
                <span className="display sl-name">{p.name}</span>
                <span className="sl-meta"><b>Scene</b> {String(i + 1).padStart(2, "0")}<b>Take</b> 1<b>Roll</b> RF</span>
              </div>
            </div>
            <div className="sl-back">
              <div className="sl-clap is-shut" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
              <span className="label sl-k">Scene {String(i + 1).padStart(2, "0")} · {p.role}</span>
              <span className="display sl-name">{p.name}</span>
              <p>{p.bio}</p>
              <span className="sl-tags">{p.focus.join(" · ")}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
