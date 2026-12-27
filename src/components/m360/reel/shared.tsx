"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { showreel } from "@/content/site";

// The reel, playing silently behind a poster. The iframe only loads once the block is near the screen.
export function ReelBg({ className = "" }: { className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  const id = showreel.youtubeId;
  return (
    <div ref={el} className={`rb ${className}`}>
      <Image src={showreel.poster} alt={showreel.posterAlt} fill sizes="100vw" style={{ objectFit: "cover" }} />
      {on && (
        <iframe className="rb-frame" tabIndex={-1} aria-hidden="true" title=""
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&modestbranding=1&playsinline=1&rel=0&disablekb=1&iv_load_policy=3`}
          allow="autoplay; encrypted-media" />
      )}
    </div>
  );
}

// The reel with sound, in a full-screen player. Escape or a click outside closes it.
export function ReelModal({ open, onClose, start = 0, id = showreel.youtubeId, title = "Redon Films showreel" }: { open: boolean; onClose: () => void; start?: number; id?: string; title?: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fm-modal" role="dialog" aria-modal="true" aria-label="Showreel" data-lenis-prevent onClick={onClose}>
      <button type="button" className="fm-close" aria-label="Close showreel">×</button>
      <div className="fm-frame" onClick={(e) => e.stopPropagation()}>
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&start=${start}`} title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      </div>
    </div>
  );
}

export const PlayIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
);
