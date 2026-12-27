import { Fragment } from "react";
import { verticals } from "@/content/site";

// Option 6: every service, moving. Seven rows, each a running line of that discipline's
// services, alternating direction. The name holds still on the left. Hover a row to stop it.
export default function CapMarquee() {
  return (
    <ul className="cmq">
      {verticals.map((v, i) => (
        <li key={v.key}>
          <div className="cmq-name"><b className="display">{v.key}</b><span className="display">{v.short}</span></div>
          <div className="cmq-track">
            <div className={`cmq-run${i % 2 ? " rev" : ""}`} style={{ animationDuration: `${28 + v.services.length * 3}s` }}>
              {Array.from({ length: 4 }, (_, k) => (
                <Fragment key={k}>{v.services.map((s) => <span key={s} aria-hidden={k > 0 || undefined}>{s}<i /></span>)}</Fragment>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
