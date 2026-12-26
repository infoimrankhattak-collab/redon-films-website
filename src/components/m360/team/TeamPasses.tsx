import type { Person } from "@/content/site";
import { Portrait, initials } from "./shared";

// Option L: every person wears their all-access crew pass. The passes hang from lanyards and swing when you touch them.
export default function TeamPasses({ team }: { team: Person[] }) {
  return (
    <ul className="cp">
      {team.map((p, i) => (
        <li key={p.name} className="cp-item" tabIndex={0} style={{ "--d": `${(i % 6) * -0.37}s` } as React.CSSProperties}>
          <span className="cp-strap" aria-hidden="true" />
          <div className="cp-pass">
            <div className="cp-head"><span>REDON FILMS</span><span>CREW</span></div>
            <div className="cp-pic"><Portrait p={p} sizes="(max-width: 700px) 45vw, 18vw" /></div>
            <div className="cp-info">
              <span className="display cp-name">{p.name}</span>
              <span className="cp-role">{p.role}</span>
            </div>
            <div className="cp-foot">
              <span className="cp-code" aria-hidden="true">{`RF-${String(i + 1).padStart(3, "0")}-${initials(p.name)}`}</span>
              <span className="cp-all">ALL ACCESS</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
