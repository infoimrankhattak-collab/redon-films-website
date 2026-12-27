"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { menu, Pic, Top, useArrows, useTimecode, type MenuProps } from "./shared";

// Option 2: the menu seen through a camera. The focus brackets glide to the word you point at and the rest falls out of focus.
export default function Viewfinder({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(3);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const tc = useTimecode();
  useArrows(keys, setOn);
  useEffect(() => {
    const fit = () => { const a = links.current[on]; if (a) setBox({ left: a.offsetLeft, top: a.offsetTop, width: a.offsetWidth, height: a.offsetHeight }); };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [on]);
  return (
    <div className="mx m-vf">
      {menu.map((m, i) => <div key={m.n} className={`m-vf-bg${i === on ? " is-on" : ""}`}><Pic m={m} /></div>)}
      <div className="m-vf-shade" />
      <i className="m-vf-c tl" /><i className="m-vf-c tr" /><i className="m-vf-c bl" /><i className="m-vf-c br" />
      <Top onClose={onClose}><span className="m-vf-rec"><b />Rec {tc}</span></Top>
      <nav className="m-vf-list" aria-label="Menu" ref={wrap}>
        <span className="m-vf-box" style={box} aria-hidden="true"><i /><i /><i /><i /></span>
        {menu.map((m, i) => (
          <Link key={m.n} ref={(el) => { links.current[i] = el; }} href={m.href} onClick={onClose} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={i === on ? "is-on" : undefined}>
            <span>{m.label}</span><em>{m.sub}</em>
          </Link>
        ))}
      </nav>
      <div className="m-vf-foot" aria-hidden="true"><span>4K · 25p</span><span>AF {menu[on].label}</span><span>Islamabad</span></div>
    </div>
  );
}
