"use client";
import Image from "next/image";
import { useState } from "react";
import { useOnLeave } from "@/lib/useOnLeave";

// A poster with a play button. The YouTube film only loads when someone presses play.
export default function FilmPlayer({ id, poster, title, label }: { id: string; poster: string; title: string; /** Shown under the play button; needed when a page has more than one film. */ label?: string }) {
  const [on, setOn] = useState(false);
  useOnLeave(() => setOn(false));
  return (
    <div className="fp">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`} title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" className="fp-poster" onClick={() => setOn(true)} data-cursor="view" aria-label={`Play ${title}`}>
          <Image src={poster} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
          <span className="fp-btn" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg></span>
          <span className="fp-label label">{label ?? "Play the film"}</span>
        </button>
      )}
    </div>
  );
}
