"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";

const filters = ["All", "Documentary", "Event", "Design"] as const;
type Filter = (typeof filters)[number];

export default function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0, warp: 0, t: 0 });
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const turb = useRef<SVGFETurbulenceElement>(null);

  // Floating preview follows the mouse with a soft lag and tilts with speed.
  useEffect(() => {
    let raf = 0;
    const move = (e: MouseEvent) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; };
    const tick = () => {
      const p = pos.current;
      const dx = p.tx - p.x;
      p.x += dx * 0.12; p.y += (p.ty - p.y) * 0.12;
      p.r += (Math.max(-12, Math.min(12, dx * 0.08)) - p.r) * 0.15;
      // Liquid warp: stronger while moving fast, settles when still.
      const speed = Math.hypot(dx, p.ty - p.y);
      p.warp += (Math.min(45, 6 + speed * 0.7) - p.warp) * 0.1;
      p.t += 0.006;
      if (disp.current) disp.current.setAttribute("scale", p.warp.toFixed(1));
      if (turb.current) turb.current.setAttribute("baseFrequency", `${(0.008 + Math.sin(p.t) * 0.003).toFixed(4)} ${(0.014 + Math.cos(p.t * 1.3) * 0.004).toFixed(4)}`);
      if (preview.current) preview.current.style.transform = `translate(${p.x}px, ${p.y}px) translate(48px, -50%) rotate(${p.r}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { pos.current.warp = 55; }, [active]);

  const list = projects.map((p, i) => ({ p, i })).filter(({ p }) => filter === "All" || p.category === filter);
  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div role="group" aria-label="Filter projects" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {filters.map((f) => (
          <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className="chip">
            {f} <sup style={{ fontSize: 10, opacity: 0.7 }}>{String(count(f)).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>

      <ol className="work-list" onMouseLeave={() => setActive(null)} style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--line)" }}>
        {list.map(({ p, i }) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className={`work-row${active !== null && active !== i ? " is-dim" : ""}`} data-cursor="view"
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="work-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="work-thumb" aria-hidden="true">
                <Image src={p.image} alt="" width={320} height={180} sizes="160px" />
              </span>
              <span className="work-main">
                <span className="work-title">{p.name}</span>
                <span className="work-sub">{p.featured ? "Three days. Eleven sessions. One region." : p.title}</span>
              </span>
              <span className="work-client">{p.client}</span>
              <span className="work-cat">{p.category}</span>
              <svg className="work-arrow" width="40" height="40" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M8 56L56 8" /><path d="M22 8h34v34" /></svg>
            </Link>
          </li>
        ))}
      </ol>

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="rf-liquid" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.008 0.014" numOctaves={2} seed={7} result="noise" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="noise" scale={10} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={preview} className={`work-preview${active !== null ? " is-on" : ""}`} aria-hidden="true">
        {projects.map((p, i) => (
          <Image key={p.slug} src={p.image} alt="" width={720} height={405} sizes="440px" className={active === i ? "is-active" : ""} />
        ))}
        <span className="work-preview-tag">{active !== null ? projects[active].discipline : ""}</span>
      </div>
    </div>
  );
}
