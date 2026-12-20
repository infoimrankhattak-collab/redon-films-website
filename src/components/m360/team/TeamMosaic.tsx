import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option C: a tight mosaic. No gaps, all black and white; hover turns a tile red and slides in the name.
export default function TeamMosaic({ team }: { team: Person[] }) {
  return (
    <ul className="tm">
      {team.map((p, i) => (
        <li key={p.name} className="tm-tile">
          <Portrait p={p} sizes="(max-width: 900px) 50vw, 25vw" />
          <span className="tm-no label">{String(i + 1).padStart(2, "0")}</span>
          <div className="tm-cap">
            <strong className="display">{p.name}</strong>
            <span>{p.role}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
