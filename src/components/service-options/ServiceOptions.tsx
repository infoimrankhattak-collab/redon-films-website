"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { bold } from "./BoldOptions";
import { simple } from "./SimpleOptions";
import { Kicker, pad, photos, Pic, pick, verticals } from "./shared";

// 1. Seven framed pictures on a white wall, each with a small museum label.
function GalleryWall() {
  return (
    <section className="so so-wall">
      <header className="so-head"><Kicker /><h2>Seven disciplines, <em>on show.</em></h2></header>
      <ul>
        {verticals.map((v) => (
          <li key={v.key} className={`w-${v.slug}`}>
            <div className="so-frame"><div><Pic v={v} sizes="(max-width: 900px) 50vw, 33vw" /></div></div>
            <div className="so-label">
              <h3>{v.name}</h3>
              <p className="so-it">{v.line}</p>
              <p>{v.services.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 2. Everything we do in one sentence. Each red word opens its discipline underneath.
const words: [string, string, string][] = [
  ["film", "We ", "film stories"], ["communications", ", ", "shape messages"], ["design", ", ", "design identities"], ["print", ", ", "print on our own press"],
  ["digital", ", ", "build online"], ["events", ", ", "stage events"], ["training", " and ", "train teams"],
];
function OneSentence() {
  const [on, setOn] = useState(0);
  const v = verticals.find((x) => x.slug === words[on][0])!;
  return (
    <section className="so so-line">
      <Kicker />
      <h2>
        {words.map(([slug, before, text], i) => (
          <span key={slug}>{before}<button type="button" aria-pressed={i === on} className={i === on ? "is-on" : ""} {...pick(() => setOn(i))}>{text}</button></span>
        ))}.
      </h2>
      <div className="so-line-detail" key={v.key}>
        <div className="so-line-pic"><Pic v={v} sizes="(max-width: 900px) 100vw, 420px" /></div>
        <div><h3>{v.name}</h3><p>{v.text}</p></div>
        <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </section>
  );
}

// 3. A printed menu: every service in view, no clicking.
function FullMenu() {
  return (
    <section className="so so-menu">
      <header><Kicker /><h2><em>The full menu.</em></h2><p>Seven disciplines, {verticals.reduce((n, v) => n + v.services.length, 0)} services. Order one, or the whole table.</p></header>
      <div className="so-menu-page"><div className="so-menu-cols">
        {verticals.map((v) => (
          <article key={v.key}>
            <h3>{v.name}</h3>
            <p className="so-it">{v.line}</p>
            <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
        </div>
        <Link href="/contact" className="so-menu-cta">Place your order <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

// 4. One idea travels along a red line through all seven disciplines.
const steps: Record<string, string> = { communications: "Find the message", design: "Give it a face", film: "Tell it on film", print: "Put it on paper", digital: "Put it online", events: "Bring people together", training: "Leave the skills behind" };
const route = Object.keys(steps).map((s) => verticals.find((v) => v.slug === s)!);
function OneIdea() {
  return (
    <section className="so so-route">
      <header className="so-head"><Kicker /><h2>One idea. <em>Seven stops.</em></h2></header>
      <ol>
        {route.map((v, i) => (
          <li key={v.key}>
            <div className="so-stop-pic"><Pic v={v} sizes="(max-width: 900px) 80vw, 240px" /></div>
            <span className="so-dot" aria-hidden="true">{i + 1}</span>
            <div className="so-stop-text"><strong>{steps[v.slug]}</strong><h3>{v.name}</h3><p>{v.services.slice(0, 4).join(", ")} and more</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// 5. Big white cards to swipe, or step through with the arrows.
function SwipeCards() {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const go = (d: number) => {
    const r = row.current!, w = (r.children[1] as HTMLElement).offsetLeft - (r.children[0] as HTMLElement).offsetLeft;
    r.scrollBy({ left: d * w, behavior: "smooth" });
  };
  return (
    <section className="so so-cards">
      <header className="so-head">
        <div><Kicker /><h2>Seven disciplines. <em>One team.</em></h2></div>
        <div className="so-arrows">
          <span>{pad(at + 1)} / 07</span>
          <button type="button" aria-label="Previous" onClick={() => go(-1)}>←</button>
          <button type="button" aria-label="Next" onClick={() => go(1)}>→</button>
        </div>
      </header>
      <ul ref={row} data-lenis-prevent-horizontal onScroll={(e) => { const r = e.currentTarget; setAt(Math.round((r.scrollLeft / Math.max(1, r.scrollWidth - r.clientWidth)) * 6)); }}>
        {verticals.map((v, i) => (
          <li key={v.key}>
            <div className="so-card-pic"><Pic v={v} sizes="(max-width: 900px) 85vw, 460px" /></div>
            <div className="so-card-body"><span>{pad(i + 1)}</span><h3>{v.name}</h3><p>{v.line}</p><ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 6. Photo prints laid out on a table. Point at one and it lifts to the front.
const tilt = [-5, 3, -2, 4, -4, 2, -3];
function Prints() {
  const [on, setOn] = useState(0);
  const v = verticals[on];
  return (
    <section className="so so-prints">
      <header className="so-head"><Kicker /><h2>Pick a picture. <em>See what we do.</em></h2></header>
      <div className="so-table" data-lenis-prevent-horizontal>
        {verticals.map((x, i) => (
          <button type="button" key={x.key} aria-pressed={i === on} className={i === on ? "is-on" : ""} style={{ "--t": `${tilt[i]}deg`, zIndex: i === on ? 9 : i } as React.CSSProperties} {...pick(() => setOn(i))}>
            <span className="so-print-pic"><Pic v={x} sizes="320px" /></span>
            <span className="so-print-name">{x.short}</span>
          </button>
        ))}
      </div>
      <div className="so-prints-text" key={v.key}>
        <div><h3>{v.name}</h3>{photos[v.slug] && <span>Photo: {photos[v.slug].note}</span>}</div>
        <p>{v.services.join("  ·  ")}</p>
      </div>
    </section>
  );
}

const options = [
  { name: "Gallery wall", text: "Seven framed pictures on a white wall, with a small label beside each. Calm, and your photography leads.", C: GalleryWall },
  { name: "One sentence", text: "Everything you do in one big sentence. Point at a phrase to open its picture and services.", C: OneSentence },
  { name: "The menu", text: "All 51 services in view, set like a restaurant menu. No clicking and no pictures.", C: FullMenu },
  { name: "One idea, seven stops", text: "A red line carries one idea through every discipline, so visitors see how they work together.", C: OneIdea },
  { name: "Swipe cards", text: "Large white cards that slide sideways. The easiest one to use on a phone.", C: SwipeCards },
  { name: "Prints on a table", text: "Photo prints laid out on a table. The one you point at lifts to the front.", C: Prints },
];

export default function ServiceOptions() {
  return (
    <div className="so-page">
      <header className="so-intro"><h1>Services section: three new designs</h1><p>Numbers 13 to 15 are new. The earlier ones are still further down the page. Tell me the number you like.</p></header>
      {[...bold.map((o, i) => ({ ...o, n: i + 13 })), ...simple.map((o, i) => ({ ...o, n: i + 7 })), ...options.map((o, i) => ({ ...o, n: i + 1 }))].map(({ name, text, C, n }) => (
        <div key={name} id={`option-${n}`} className="so-opt">
          <div className="so-tag"><b>{n}</b><div><strong>{name}</strong><p>{text}</p></div></div>
          <C />
        </div>
      ))}
    </div>
  );
}
