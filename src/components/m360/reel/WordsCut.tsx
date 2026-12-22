"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clips } from "./clips";
import { ReelModal, PlayIcon } from "./shared";

// Option 11: the reel as a sentence. One full-screen line per project ("We film villages.", "We stage summits."), and
// every line cuts to that project's frame as you scroll, like an edit cutting on the beat. It ends on Play.
export default function WordsCut() {
  const sec = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const r = sec.current!.getBoundingClientRect();
      const p = Math.min(0.999, Math.max(0, -r.top / (r.height - innerHeight)));
      setI(Math.floor(p * (clips.length + 1)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const end = i >= clips.length;
  return (
    <section ref={sec} className="wc" aria-label="Showreel" style={{ height: `${(clips.length + 1) * 80 + 100}svh` }}>
      <div className="wc-stick">
        {clips.map((c, k) => (
          <div key={c.key} className={`wc-bg ${k === i || (end && k === clips.length - 1) ? "is-on" : ""}`} aria-hidden="true">
            <Image src={c.image} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        ))}
        <span className="wc-shade" aria-hidden="true" />
        <div className="wc-count label" aria-hidden="true">{String(Math.min(i + 1, clips.length)).padStart(2, "0")} / {String(clips.length).padStart(2, "0")}</div>
        <ol className="wc-lines">
          {clips.map((c, k) => (
            <li key={c.key} className={k === i ? "is-on" : k < i ? "is-past" : ""}>
              <span className="display wc-verb">{c.verb}</span>
              <span className="label wc-src">{c.label} · {c.client}</span>
            </li>
          ))}
        </ol>
        <div className={`wc-end ${end ? "is-on" : ""}`}>
          <span className="display wc-verb">And we cut it<br />into two minutes.</span>
          <button type="button" className="ct2-btn" onClick={() => setOpen(true)} tabIndex={end ? 0 : -1}><PlayIcon /> Play the reel</button>
        </div>
      </div>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
