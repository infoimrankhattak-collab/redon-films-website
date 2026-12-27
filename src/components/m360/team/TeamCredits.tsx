"use client";
import { useEffect, useRef, useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option A: end credits. Names roll like a film's credits; hover one and their portrait floats by the cursor.
export default function TeamCredits({ team }: { team: Person[] }) {
  const [on, setOn] = useState<number | null>(null);
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const m = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const t = () => { x += (tx - x) * 0.14; y += (ty - y) * 0.14; if (card.current) card.current.style.transform = `translate(${x + 30}px, ${y - 140}px)`; raf = requestAnimationFrame(t); };
    window.addEventListener("mousemove", m); raf = requestAnimationFrame(t);
    return () => { window.removeEventListener("mousemove", m); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="tc">
      <p className="tc-top label">Redon Films · Presents</p>
      <ol className="tc-list" onMouseLeave={() => setOn(null)}>
        {team.map((p, i) => (
          <li key={p.name} onMouseEnter={() => setOn(i)} className={on === i ? "is-on" : on !== null ? "is-dim" : undefined}>
            <span className="tc-role">{p.role}</span>
            <span className="tc-name display">{p.name}</span>
            <span className="tc-thumb"><Portrait p={p} sizes="80px" /></span>
          </li>
        ))}
      </ol>
      <div ref={card} className={`tc-card${on !== null ? " is-on" : ""}`} aria-hidden="true">
        {team.map((p, i) => <div key={p.name} className={`tc-card-img${on === i ? " is-on" : ""}`}><Portrait p={p} sizes="240px" /></div>)}
      </div>
    </div>
  );
}
