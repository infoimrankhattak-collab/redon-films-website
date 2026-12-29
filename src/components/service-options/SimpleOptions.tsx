"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { icons } from "./icons";
import { Kicker, Pic, verticals } from "./shared";

// 7. A small photo and a name. Nothing else.
function PhotoName() {
  return (
    <section className="so ss ss-pn">
      <header><Kicker /><h2>What we do</h2></header>
      <ul>
        {verticals.map((v) => <li key={v.key}><div><Pic v={v} sizes="(max-width: 900px) 50vw, 25vw" /></div><h3>{v.name}</h3></li>)}
        <li className="ss-talk"><Link href="/contact">Tell us what you need <span aria-hidden="true">→</span></Link></li>
      </ul>
    </section>
  );
}

// 8. Seven line icons.
function Icons() {
  return (
    <section className="so ss ss-ic">
      <header><Kicker /><h2>What we do</h2></header>
      <ul>
        {verticals.map((v) => (
          <li key={v.key}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[v.slug] }} />
            <h3>{v.name}</h3><p>{v.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 9. Only the seven words, centred.
function Words() {
  return (
    <section className="so ss ss-wd">
      <Kicker />
      <p>{verticals.map((v, i) => <span key={v.key}>{v.short}{i < verticals.length - 1 && <i aria-hidden="true" />} </span>)}</p>
      <div>All by one team, under one roof.</div>
      <Link href="/contact">Start a project <span aria-hidden="true">→</span></Link>
    </section>
  );
}

// 10. Name on the left, its services on the right.
function PlainTable() {
  return (
    <section className="so ss ss-tb">
      <header><Kicker /><h2>What we do</h2></header>
      <dl>{verticals.map((v) => <div key={v.key}><dt>{v.name}</dt><dd>{v.services.join(", ")}</dd></div>)}</dl>
    </section>
  );
}

// 11. Seven lines that open.
function OpenLines() {
  const [on, setOn] = useState(0);
  return (
    <section className="so ss ss-ol">
      <header><Kicker /><h2>What we do</h2></header>
      <div>
        {verticals.map((v, i) => (
          <div key={v.key} className={i === on ? "is-on" : ""}>
            <h3><button type="button" aria-expanded={i === on} onClick={() => setOn(i === on ? -1 : i)}>{v.name}<i aria-hidden="true" /></button></h3>
            <div className="ss-open"><p>{v.services.join(", ")}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// 12. One wide photo, seven names under it.
function OnePhoto() {
  return (
    <section className="so ss ss-op">
      <div className="ss-op-pic"><Image src="/images/work/connecting-pakistan/outdoor-session.jpg" alt="A woman speaks to a circle of women outdoors, from Connecting Pakistan" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 45%" }} /></div>
      <div className="ss-op-text">
        <header><Kicker /><h2>What we do</h2></header>
        <ul>{verticals.map((v) => <li key={v.key}>{v.name}</li>)}</ul>
      </div>
    </section>
  );
}

export const simple = [
  { name: "Photo and name", text: "Seven photos, seven names. Nothing to click or read.", C: PhotoName },
  { name: "Icons", text: "A thin line icon, the name and one short line for each.", C: Icons },
  { name: "Seven words", text: "Only the seven words in large type. The simplest of all.", C: Words },
  { name: "Plain list", text: "The name on the left and its services on the right, all in view.", C: PlainTable },
  { name: "Open a line", text: "Seven lines. Tap one and its services open underneath.", C: OpenLines },
  { name: "One photo", text: "One wide photo with the seven names beside it.", C: OnePhoto },
];
