import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option M: an editorial gallery. Big portraits in three staggered columns, each photo drifting inside its frame as you scroll.
export default function TeamGallery({ team }: { team: Person[] }) {
  return (
    <ul className="gl">
      {team.map((p, i) => (
        <li key={p.name} className="gl-item">
          <div className="gl-frame"><div className="gl-pic"><Portrait p={p} sizes="(max-width: 700px) 50vw, 30vw" /></div></div>
          <div className="gl-cap">
            <span className="gl-no label">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="display gl-name">{p.name}</h3>
            <p className="gl-role"><em className="serif">{p.role}</em></p>
          </div>
        </li>
      ))}
    </ul>
  );
}
