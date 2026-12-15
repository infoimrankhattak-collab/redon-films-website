"use client";
import { useEffect, useRef } from "react";

// Live film grain (canvas noise, ~24fps) plus drifting red light leaks.
export default function FilmGrain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Small noise tiles, repeated across a full-resolution canvas with a random offset each frame.
    const tiles = Array.from({ length: 4 }, () => {
      const t = document.createElement("canvas");
      t.width = t.height = 128;
      const tc = t.getContext("2d")!;
      const img = tc.createImageData(128, 128);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      tc.putImageData(img, 0, 0);
      return ctx.createPattern(t, "repeat")!;
    });
    const size = () => { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; };
    size();
    window.addEventListener("resize", size);
    let f = 0, last = 0, raf = 0;
    const tick = (t: number) => {
      if (t - last > 42) {
        const ox = Math.random() * 128, oy = Math.random() * 128;
        ctx.setTransform(1, 0, 0, 1, -ox, -oy);
        ctx.fillStyle = tiles[f++ % tiles.length];
        ctx.fillRect(0, 0, canvas.width + 128, canvas.height + 128);
        last = t;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);

  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div className="leak leak-a" />
      <div className="leak leak-b" />
      <canvas ref={ref} className="grain" />
    </div>
  );
}
