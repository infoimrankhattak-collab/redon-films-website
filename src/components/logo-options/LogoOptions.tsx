"use client";
import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
import { logos, type Logo } from "./logos";

// Every logo gets the same visual area, so wide and square ones look equally big.
function Mark({ l }: { l: Logo }) {
  if (!l.src) return <span className="lo-name">{l.name}</span>;
  const k = Math.sqrt(l.w! / l.h!) * (l.s ?? 1);
  return <Image className="lo-img" src={l.src} alt={l.name} width={l.w} height={l.h} sizes="240px" style={{ "--k": k.toFixed(3) } as CSSProperties} />;
}
const Label = () => <span className="lo-kicker">RF / 04 <i aria-hidden="true" /> Our clients &amp; partners</span>;

// 1. A black wall. One hairline grid, one logo per cell.
function Wall() {
  return (
    <section className="lo lo-wall">
      <ul>
        <li className="lo-wall-h"><Label /><h2>Trusted by <em>the names you know.</em></h2></li>
        {logos.map((l) => <li key={l.name}><Mark l={l} /></li>)}
      </ul>
    </section>
  );
}

// 2. Logos sit in the dark; a soft light follows the mouse. On phones all stay lit.
function Spotlight() {
  const move = (e: PointerEvent<HTMLElement>) => {
    const s = e.currentTarget, r = s.getBoundingClientRect(), g = s.querySelector(".lo-spot-stage")!.getBoundingClientRect();
    for (const [k, n] of [["--x", e.clientX - r.left], ["--y", e.clientY - r.top], ["--mx", e.clientX - g.left], ["--my", e.clientY - g.top]] as const) s.style.setProperty(k, `${n}px`);
  };
  const list = (lit: boolean) => <ul className={lit ? "is-lit" : ""} aria-hidden={lit || undefined}>{logos.map((l) => <li key={l.name}><Mark l={l} /></li>)}</ul>;
  return (
    <section className="lo lo-spot" onPointerMove={move}>
      <header><Label /><h2>In <em>good company.</em></h2></header>
      <div className="lo-spot-stage">{list(false)}{list(true)}</div>
    </section>
  );
}

// 3. Two slow rows gliding in opposite directions.
function Glide() {
  const rows = [logos.filter((_, i) => i % 2 === 0), logos.filter((_, i) => i % 2 === 1)];
  return (
    <section className="lo lo-glide">
      <header><Label /><h2>They trust us <em>with their stories.</em></h2></header>
      {rows.map((r, n) => (
        <div key={n} className="lo-row"><ul className={n ? "is-back" : ""}>{[0, 1].flatMap((c) => r.map((l) => <li key={`${c}${l.name}`} aria-hidden={c > 0 || undefined}><Mark l={l} /></li>))}</ul></div>
      ))}
    </section>
  );
}

// 4. Set like the closing credits of a film, in three groups.
const groups: [Logo["group"], string][] = [["gov", "Government & missions"], ["dev", "Development partners"], ["corp", "Brands"]];
function Credits() {
  return (
    <section className="lo lo-credits">
      <header><Label /><h2><em>With thanks to</em></h2></header>
      {groups.map(([g, t]) => (
        <div key={g} className="lo-group"><h3>{t}</h3><ul>{logos.filter((l) => l.group === g).sort((a, b) => Number(!a.src) - Number(!b.src)).map((l) => <li key={l.name}><Mark l={l} /></li>)}</ul></div>
      ))}
    </section>
  );
}

const options = [
  { name: "The black wall", text: "One logo per cell on a fine grid. Still, orderly and very clear.", C: Wall },
  { name: "Spotlight", text: "Logos rest in the dark and a soft light follows the mouse. On phones they all stay lit.", C: Spotlight },
  { name: "Slow glide", text: "Two rows of large logos drift slowly in opposite directions.", C: Glide },
  { name: "Closing credits", text: "Grouped and centred like the end credits of a film.", C: Credits },
];
export default function LogoOptions() {
  return (
    <div className="lo-page">
      <header className="lo-intro"><h1>Client logos: four dark samples</h1><p>All 22 names are here. Where a name is written in plain letters, we still need that logo file.</p></header>
      {options.map(({ name, text, C }, i) => (
        <div key={name} id={`option-${i + 1}`}><div className="lo-tag"><b>{i + 1}</b><div><strong>{name}</strong><p>{text}</p></div></div><C /></div>
      ))}
    </div>
  );
}
