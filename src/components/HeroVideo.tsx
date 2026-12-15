"use client";
import { useEffect, useRef } from "react";

// Temporary loop. Replace /video/hero-loop.mp4 with a 15–20 second cut of the showreel.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);
  return (
    <video ref={ref} src="/video/hero-loop.mp4" poster="/video/hero-poster.jpg" autoPlay muted loop playsInline aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", background: "var(--tile)" }} />
  );
}
