"use client";
import { useEffect, useRef, useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// Option J: polaroids scattered across a table. Pick one up and drag it anywhere; it comes to the top. On phones they sit in a loose pile you scroll past.
const spots = [[4,6,-6],[22,2,4],[40,8,-3],[58,3,7],[76,7,-5],[10,40,5],[29,44,-7],[47,38,3],[65,43,-4],[82,39,6],[18,72,-2],[60,74,5]];

export default function TeamTable({ team }: { team: Person[] }) {
  const [pos, setPos] = useState(() => team.map((_, i) => ({ x: 0, y: 0, z: i + 1 })));
  const top = useRef(team.length + 1);
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const [fine, setFine] = useState(false);
  useEffect(() => { setFine(window.matchMedia("(pointer: fine) and (min-width: 901px)").matches); }, []);

  const down = (i: number) => (e: React.PointerEvent<HTMLLIElement>) => {
    if (!fine) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const z = ++top.current;
    setPos((ps) => ps.map((q, j) => (j === i ? { ...q, z } : q)));
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: pos[i].x, oy: pos[i].y };
    e.currentTarget.classList.add("is-held");
  };
  const move = (e: React.PointerEvent<HTMLLIElement>) => {
    const d = drag.current; if (!d) return;
    const x = d.ox + e.clientX - d.sx, y = d.oy + e.clientY - d.sy;
    setPos((ps) => ps.map((q, j) => (j === d.i ? { ...q, x, y } : q)));
  };
  const up = (e: React.PointerEvent<HTMLLIElement>) => { drag.current = null; e.currentTarget.classList.remove("is-held"); };

  return (
    <div className="tb">
      <span className="tb-hint label">{fine ? "Drag the photos around" : "The crew, on the table"}</span>
      <ul className="tb-table">
        {team.map((p, i) => {
          const [l, t, r] = spots[i % spots.length];
          return (
            <li key={p.name} className="tb-pol" onPointerDown={down(i)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
              style={{ "--l": `${l}%`, "--t": `${t}%`, "--r": `${r}deg`, "--x": `${pos[i].x}px`, "--y": `${pos[i].y}px`, zIndex: pos[i].z } as React.CSSProperties}>
              <div className="tb-pic"><Portrait p={p} sizes="220px" /></div>
              <span className="tb-name">{p.name}</span>
              <span className="tb-role">{p.role}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
