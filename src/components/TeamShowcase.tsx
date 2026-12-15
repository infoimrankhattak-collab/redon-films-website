"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Person } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");

export default function TeamShowcase({ team, leads = 3 }: { team: Person[]; leads?: number }) {
  const leaders = team.slice(0, leads);
  const crew = team.slice(leads);
  const [slide, setSlide] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0 });

  const go = (d: number) => setSlide((s) => (s + d + leaders.length) % leaders.length);

  // Floating portrait follows the cursor over the crew list.
  useEffect(() => {
    let raf = 0;
    const move = (e: MouseEvent) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; };
    const tick = () => {
      const p = pos.current;
      const dx = p.tx - p.x;
      p.x += dx * 0.14; p.y += (p.ty - p.y) * 0.14;
      p.r += (Math.max(-8, Math.min(8, dx * 0.06)) - p.r) * 0.15;
      if (preview.current) preview.current.style.transform = `translate(${p.x}px, ${p.y}px) translate(40px, -50%) rotate(${p.r}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  const lead = leaders[slide];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
      {/* Leadership slider */}
      <div className="lead" role="group" aria-roledescription="carousel" aria-label="Leadership">
        <div className="lead-photo">
          {leaders.map((m, i) => (
            <div key={m.name} className={`lead-img${i === slide ? " is-active" : ""}`} aria-hidden={i !== slide}>
              {m.photo ? (
                <Image src={m.photo} alt={m.name} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover" }} priority={i === 0} />
              ) : (
                <div className="display lead-initials">{initials(m.name)}</div>
              )}
            </div>
          ))}
          <span className="lead-count display">{pad(slide + 1)} <span style={{ color: "var(--muted)" }}>— {pad(leaders.length)}</span></span>
        </div>

        <div className="lead-text" aria-live="polite">
          <span className="label" style={{ color: "var(--red)" }}>Leadership</span>
          <div key={lead.name} className="lead-anim">
            <h3 className="display lead-name">{lead.name}</h3>
            <p className="lead-role">{lead.role}</p>
            <p className="lead-bio">{lead.bio}</p>
            <ul className="lead-tags">
              {lead.focus.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div className="lead-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous person">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next person">→</button>
            <ol className="lead-dots">
              {leaders.map((m, i) => (
                <li key={m.name}>
                  <button type="button" onClick={() => setSlide(i)} aria-label={m.name} aria-current={i === slide} className={i === slide ? "is-active" : ""}>
                    <span className="lead-dot-num">{pad(i + 1)}</span> {m.name.split(" ")[0]}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Crew list */}
      <div>
        <div className="crew-head label">
          <span>No.</span><span>Name</span><span className="hide-sm">Role</span>
        </div>
        <ol className={`crew${hover !== null ? " has-hover" : ""}`} onMouseLeave={() => setHover(null)}>
          {crew.map((m, i) => (
            <li key={m.name} className={`crew-row${hover === i ? " is-active" : ""}`} onMouseEnter={() => setHover(i)} tabIndex={0} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
              <span className="crew-num">{pad(i + leads + 1)}</span>
              <span className="crew-thumb">
                {m.photo ? <Image src={m.photo} alt="" width={96} height={120} /> : <span className="display">{initials(m.name)}</span>}
              </span>
              <span className="display crew-name">{m.name}</span>
              <span className="crew-role">{m.role}</span>
            </li>
          ))}
        </ol>
      </div>

      <div ref={preview} className={`crew-preview${hover !== null ? " is-on" : ""}`} aria-hidden="true">
        {crew.map((m, i) => (
          <div key={m.name} className={`crew-preview-img${hover === i ? " is-active" : ""}`}>
            {m.photo ? <Image src={m.photo} alt="" fill sizes="280px" style={{ objectFit: "cover" }} /> : <div className="display lead-initials" style={{ fontSize: 80 }}>{initials(m.name)}</div>}
          </div>
        ))}
        {hover !== null && <span className="work-preview-tag">{crew[hover].role}</span>}
      </div>
    </div>
  );
}
