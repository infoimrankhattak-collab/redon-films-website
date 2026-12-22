"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { work, short } from "./data";

// Option J: four projects in a seamless 2 × 2 mosaic. Point at one and it grows to take most of
// the space, pushing the other three into slim strips; its colour and story come in.
export default function MosaicGrow() {
  const [on, setOn] = useState(0);
  // A tap on a closed tile opens it; a second tap (or a click on the open one) goes to the project.
  const wasOn = useRef(true);
  const col = on % 2, row = Math.floor(on / 2);
  return (
    <section className="mg" aria-label="Selected work"
      style={{ gridTemplateColumns: col ? "1fr 3fr" : "3fr 1fr", gridTemplateRows: row ? "1fr 3fr" : "3fr 1fr" }}>
      {work.map((p, i) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className={`mg-t${i === on ? " is-on" : ""}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} onFocus={() => setOn(i)}
          onPointerDown={() => { wasOn.current = i === on; }} onClick={(e) => { if (!wasOn.current) { e.preventDefault(); setOn(i); } wasOn.current = true; }} data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
          <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 100vw, 75vw" style={{ objectFit: "cover" }} />
          <span className="mg-n display">0{i + 1}</span>
          <span className="mg-cap">
            <span className="label">{p.category} · {p.client}</span>
            <span className="mg-name display">{p.name}</span>
            <span className="mg-sum">{p.summary}</span>
            <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
