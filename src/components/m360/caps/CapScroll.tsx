"use client";
import { useEffect, useRef, useState } from "react";
import { verticals } from "@/content/site";
import VerticalArt from "../VerticalArt";

// Option 4: a scroll story. The picture and giant letter stay pinned on the left
// and change as each discipline scrolls past on the right.
export default function CapScroll() {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="csc">
      <div className="csc-pin">
        <div className="csc-art">
          {verticals.map((v, i) => <div key={v.key} className={`csc-slide${on === i ? " is-on" : ""}`}><VerticalArt v={v} sizes="45vw" /></div>)}
          <span className="csc-k display" key={on}>{verticals[on].key}</span>
        </div>
        <div className="csc-dots" aria-hidden="true">{verticals.map((v, i) => <i key={v.key} className={on === i ? "is-on" : undefined} />)}</div>
      </div>
      <ol ref={list} className="csc-list">
        {verticals.map((v, i) => (
          <li key={v.key} data-i={i} className={on === i ? "is-on" : undefined}>
            <span className="label">{v.key} · {v.services.length} services</span>
            <h3 className="display">{v.name}</h3>
            <p className="csc-line">{v.line}</p>
            <p className="csc-text">{v.text}</p>
            <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
