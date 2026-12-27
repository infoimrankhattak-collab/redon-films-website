"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { verticals, type Project } from "@/content/site";

// Layout rhythm: one cinematic full-width piece, then pairs of equal height.
const shapes = ["wide", "l", "r", "r2", "l2"] as const;

// A project left alone on the last row takes the full width, so the page never ends half empty.
const shapeOf = (i: number, n: number) => {
  const shape = shapes[i % shapes.length];
  return i === n - 1 && (shape === "l" || shape === "r2") ? "wide" : shape;
};

const short = (k: string) => verticals.find((v) => v.key === k)?.short ?? k;

function Card({ p, i, shape }: { p: Project; i: number; shape: (typeof shapes)[number] }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [preview, setPreview] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Hover for a moment on desktop and the film starts playing, muted, inside the frame.
  const enter = () => {
    if (!p.youtubeId || !window.matchMedia("(pointer: fine)").matches) return;
    timer.current = setTimeout(() => setPreview(true), 450);
  };
  const leave = () => { if (timer.current) clearTimeout(timer.current); setPreview(false); };

  return (
    <article ref={ref} className={`ws-card ws-${shape}${inView ? " is-in" : ""}`}>
      <Link href={`/work/${p.slug}`} className="ws-link" data-cursor="view" onMouseEnter={enter} onMouseLeave={leave} aria-label={`${p.name}, ${p.client}`}>
        <div className="ws-media">
          <Image src={p.image} alt={p.imageAlt} fill sizes={shape === "wide" ? "100vw" : "(max-width: 900px) 100vw, 60vw"} style={{ objectFit: "cover" }} priority={i === 0} />
          {preview && p.youtubeId && (
            <iframe className="ws-video" tabIndex={-1} aria-hidden="true" title=""
              src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${p.youtubeId}&modestbranding=1&playsinline=1&rel=0&start=15`}
              allow="autoplay; encrypted-media" />
          )}
          <span className="ws-no display">{String(i + 1).padStart(2, "0")}</span>
          <ul className="ws-keys" aria-label="Disciplines">
            {p.disciplines.map((k) => <li key={k} title={short(k)}>{k}</li>)}
          </ul>
          {p.youtubeId && <span className="ws-play label"><span aria-hidden="true">▶</span> Film</span>}
          {shape === "wide" && (
            <div className="ws-over">
              <span className="label">{p.client}</span>
              <h3 className="ws-title display">{p.name}</h3>
            </div>
          )}
        </div>
        {shape !== "wide" && (
          <div className="ws-meta">
            <span className="label ws-client">{p.client}</span>
            <h3 className="ws-title display">{p.name}</h3>
            <p>{p.summary}</p>
            <span className="ws-tags label">{p.disciplines.map(short).join(" · ")}</span>
          </div>
        )}
      </Link>
    </article>
  );
}

// The portfolio: filter by discipline, asymmetric editorial layout, video on hover.
export default function WorkShowcase({ projects, limit }: { projects: Project[]; limit?: number }) {
  const keys = verticals.map((v) => v.key).filter((k) => projects.some((p) => p.disciplines.includes(k)));
  const [filter, setFilter] = useState<string>("all");
  const list = (filter === "all" ? projects : projects.filter((p) => p.disciplines.includes(filter))).slice(0, limit);

  return (
    <div className="ws">
      <div className="ws-filters" role="group" aria-label="Filter work by discipline">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All work <sup>{projects.length}</sup></button>
        {keys.map((k) => (
          <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
            <b>{k}</b> {short(k)} <sup>{projects.filter((p) => p.disciplines.includes(k)).length}</sup>
          </button>
        ))}
      </div>
      <div className="ws-grid" key={filter}>
        {list.map((p, i) => <Card key={p.slug} p={p} i={i} shape={shapeOf(i, list.length)} />)}
      </div>
    </div>
  );
}
