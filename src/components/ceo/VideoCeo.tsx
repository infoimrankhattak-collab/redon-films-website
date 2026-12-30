"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const subs = [
  "When we started Redon Films, we wanted to make work people remember.",
  "Long after the screen goes dark.",
  "Twenty years on, that is still the only measure we care about.",
  "Attention is a moment. Feeling stays.",
];

// Option 1: a short to-camera clip that plays muted with subtitles until you ask for sound.
export default function VideoCeo() {
  const [i, setI] = useState(0);
  const [sound, setSound] = useState(false);
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % subs.length), 3200);
    v.current?.play().catch(() => {});
    return () => clearInterval(id);
  }, []);
  return (
    <section className="c1">
      <div className="c1-frame">
        <Image src="/images/team/imran-k-khattak.webp" alt="" fill sizes="100vw" className="c1-bg" aria-hidden="true" />
        <video ref={v} src="/video/hero-loop.mp4" muted loop playsInline autoPlay aria-hidden="true" className="c1-leak" />
        <div className="c1-subject"><Image src="/images/team/imran-k-khattak.webp" alt="Imran Karim Khattak" fill sizes="40vw" style={{ objectFit: "cover" }} /></div>
        <span className="c1-placeholder label">Placeholder · your 30 to 45 second clip goes here</span>
        <div className="c1-third"><span className="display">Imran Karim Khattak</span><span>Chief Executive Officer</span></div>
        <p key={i} className="c1-sub">{subs[i]}</p>
        <button type="button" className="c1-sound" onClick={() => setSound((s) => !s)} aria-pressed={sound}>
          <span aria-hidden="true">{sound ? "■" : "▶"}</span> {sound ? "Sound on (clip needed)" : "Tap for sound"}
        </button>
      </div>
    </section>
  );
}
