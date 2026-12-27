"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type TouchEvent, type WheelEvent } from "react";
import { menu, team, verticals, type MenuItem } from "@/content/site";

/** keys: listen for arrow keys (only when the menu is really open, not in a small preview). */
export type MenuProps = { onClose: () => void; keys?: boolean };
export { menu, verticals };

// The picture for a destination. The team is shown as its own people, not one person.
export function Pic({ m, sizes = "100vw" }: { m: MenuItem; sizes?: string }) {
  if (m.label === "Team") {
    return <span className="mx-faces" aria-hidden="true">{team.filter((p) => p.photo).slice(0, 8).map((p) => <span key={p.name}><Image src={p.photo!} alt="" fill sizes="20vw" /></span>)}</span>;
  }
  return <Image src={m.image} alt="" fill sizes={sizes} style={{ objectFit: "cover", objectPosition: m.pos ?? "50% 50%" }} />;
}

export function Top({ onClose, children }: MenuProps & { children?: React.ReactNode }) {
  return (
    <div className="mx-top">
      <Link href="/" onClick={onClose} aria-label="Redon Films home"><Image src="/images/redon-logo.png" alt="Redon Films" width={124} height={48} style={{ height: 44, width: "auto" }} /></Link>
      {children}
      <button type="button" className="mx-x" onClick={onClose} aria-label="Close menu">
        <svg width="20" height="20" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 3l16 16" /><path d="M19 3L3 19" /></svg>
      </button>
    </div>
  );
}

export function Disciplines({ onClose }: MenuProps) {
  return <nav className="mx-disc" aria-label="Disciplines">{verticals.map((v) => <Link key={v.key} href={`/#v-${v.slug}`} onClick={onClose}><b>{v.key}</b>{v.short}</Link>)}</nav>;
}

/** Up/Down/Left/Right move between destinations. */
export function useArrows(on: boolean | undefined, set: (f: (i: number) => number) => void) {
  useEffect(() => {
    if (!on) return;
    const k = (e: KeyboardEvent) => {
      const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); set((i) => (i + d + menu.length) % menu.length); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [on, set]);
}

/** Swipe on a phone, or scroll sideways or down with a wheel, to step through the destinations. */
export function useSteps(set: (f: (i: number) => number) => void) {
  const from = useRef<{ x: number; y: number } | null>(null);
  const last = useRef(0);
  const step = (d: number) => set((i) => Math.max(0, Math.min(menu.length - 1, i + d)));
  return {
    onTouchStart: (e: TouchEvent) => { from.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd: (e: TouchEvent) => {
      if (!from.current) return;
      const dx = e.changedTouches[0].clientX - from.current.x, dy = e.changedTouches[0].clientY - from.current.y, d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      from.current = null;
      if (Math.abs(d) > 36) step(d < 0 ? 1 : -1);
    },
    onWheel: (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY, now = Date.now();
      if (Math.abs(d) < 8 || now - last.current < 260) return;
      last.current = now; step(d > 0 ? 1 : -1);
    },
  };
}

export function useTimecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const t0 = performance.now(), p = (n: number) => String(Math.floor(n)).padStart(2, "0");
    const id = setInterval(() => { const s = (performance.now() - t0) / 1000; setTc(`00:${p(s / 60)}:${p(s % 60)}:${p((s % 1) * 25)}`); }, 80);
    return () => clearInterval(id);
  }, []);
  return tc;
}
