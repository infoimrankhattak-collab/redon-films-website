"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { work, short } from "./data";

// Option D: four tall slices side by side, each a sliver of its picture with the name running
// up the side. Point at one (or tap it) and it opens wide to show the project; the others narrow.
export default function WorkSlices() {
  const [on, setOn] = useState(0);
  // A tap on a closed tile opens it; a second tap (or a click on the open one) goes to the project.
  const wasOn = useRef(true);
  return (
    <section className="wk-sl" aria-label="Selected work">
      {work.map((p, i) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className={`wk-sl-item${i === on ? " is-on" : ""}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} onFocus={() => setOn(i)} onPointerDown={() => { wasOn.current = i === on; }} onClick={(e) => { if (!wasOn.current) { e.preventDefault(); setOn(i); } wasOn.current = true; }} data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
          <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: "cover" }} />
          <span className="wk-sl-shade" aria-hidden="true" />
          <span className="wk-sl-n display">0{i + 1}</span>
          <span className="wk-sl-side display" aria-hidden="true">{p.name}</span>
          <span className="wk-sl-body">
            <span className="label">{p.category} · {p.client}</span>
            <span className="wk-sl-name display">{p.name}</span>
            <span className="wk-sl-sum">{p.summary}</span>
            <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
