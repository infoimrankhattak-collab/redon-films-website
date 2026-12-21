import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option I: one card per person. As you scroll, each new card slides up and stacks on top of the last, like a deck being dealt.
export default function TeamStack({ team }: { team: Person[] }) {
  return (
    <ol className="st">
      {team.map((p, i) => (
        <li key={p.name} className="st-card" style={{ "--i": i } as React.CSSProperties}>
          <div className="st-pic"><Portrait p={p} sizes="(max-width: 800px) 100vw, 40vw" /></div>
          <div className="st-body">
            <span className="st-no display">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="display st-name">{p.name}</h3>
              <p className="st-role">{p.role}</p>
            </div>
            <p className="st-bio">{p.bio}</p>
            <span className="st-tags">{p.focus.join(" · ")}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
