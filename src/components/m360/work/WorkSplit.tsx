"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { work, short } from "./data";

// Option C: the screen splits in two. Pictures scroll past on the right while the left
// half holds still and changes title, client and story to match the picture in view.
export default function WorkSplit() {
  const [on, setOn] = useState(0);
  const pics = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    pics.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const p = work[on];
  return (
    <section className="wk-split" aria-label="Selected work">
      <div className="wk-split-text">
        <div className="wk-split-stick">
          <span className="wk-split-count display" aria-hidden="true"><b key={on}>0{on + 1}</b>/0{work.length}</span>
          <div key={p.slug} className="wk-split-swap">
            <span className="label" style={{ color: "var(--red)" }}>{p.category} · {p.client}</span>
            <h3 className="wk-split-name display">{p.name}</h3>
            <p className="wk-split-sum">{p.summary}</p>
            <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
            <Link href={`/work/${p.slug}`} className="underline-link">View project →</Link>
          </div>
          <ol className="wk-split-dots" aria-hidden="true">{work.map((w, i) => <li key={w.slug} className={i === on ? "is-on" : ""} />)}</ol>
        </div>
      </div>
      <div className="wk-split-pics">
        {work.map((w, i) => (
          <Link key={w.slug} ref={(el) => { pics.current[i] = el; }} data-i={i} href={`/work/${w.slug}`} className={`wk-split-pic${i === on ? " is-on" : ""}`} data-cursor="view" aria-label={`${w.name}, ${w.client}`}>
            <Image src={w.image} alt={w.imageAlt} fill sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: "cover" }} />
            <span className="wk-split-mob">
              <span className="label">{w.category}</span>
              <span className="display">{w.name}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
