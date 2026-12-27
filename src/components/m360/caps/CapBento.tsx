import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

const span = ["cbo-big", "", "", "cbo-wide", "", "cbo-wide", ""];

// Option 3: everything at once. All seven disciplines are on screen together as a
// bento of cards, each with its full service list. Nothing to click to find out.
export default function CapBento() {
  return (
    <ul className="cbo">
      {verticals.map((v, i) => (
        <li key={v.key} className={`cbo-t ${span[i]}`}>
          {(i === 0 || i === 3 || i === 5) && <div className="cbo-art"><VerticalArt v={v} sizes="50vw" /></div>}
          <div className="cbo-txt">
            <span className="cbo-k display">{v.key}</span>
            <h3 className="display">{v.name}</h3>
            <p className="cbo-line">{v.line}</p>
            <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
