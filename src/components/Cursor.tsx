"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // The element under the pointer changes when the page does, so drop any hover state left from the last page.
  useEffect(() => { ring.current?.classList.remove("is-view", "is-link"); }, [path]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const html = document.documentElement;
    html.classList.add("has-cursor", "cur-out");
    let mx = 0, my = 0, rx = 0, ry = 0, raf = 0, last = 0, seen = false;

    const tick = (t: number) => {
      // Frame-rate independent easing, so the ring glides the same on 60Hz and 120Hz screens and after a dropped frame.
      const dt = last ? Math.min(t - last, 64) : 16; last = t;
      const k = 1 - Math.pow(1 - 0.3, dt / 16.67);
      rx += (mx - rx) * k; ry += (my - ry) * k;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(mx - rx) + Math.abs(my - ry) > 0.1) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const move = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; rx = mx; ry = my; }
      html.classList.remove("cur-out");
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      kick();
    };
    const over = (e: Event) => {
      const t = e.target as Element | null;
      if (!t?.closest || !ring.current) return;
      const view = t.closest("[data-cursor='view']");
      const link = t.closest("a, button, [role='button'], label, select");
      ring.current.classList.toggle("is-view", !!view);
      ring.current.classList.toggle("is-link", !view && !!link);
      document.documentElement.classList.toggle("cur-hide", !!t.closest("[data-cursor='none']"));
    };
    const leave = () => html.classList.add("cur-out");
    const reset = () => ring.current?.classList.remove("is-view", "is-link");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("popstate", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("popstate", reset);
      cancelAnimationFrame(raf);
      html.classList.remove("has-cursor", "cur-out");
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cur" aria-hidden="true" />
      <div ref={ring} className="ring" aria-hidden="true"><span>VIEW</span></div>
    </>
  );
}
