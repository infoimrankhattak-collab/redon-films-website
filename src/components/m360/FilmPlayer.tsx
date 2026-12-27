"use client";
import Image from "next/image";
import { useState } from "react";

// A poster with a play button. The film (YouTube, or our own file) only loads when someone presses play.
export default function FilmPlayer({ id, src, poster, title }: { id?: string; src?: string; poster: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="fp">
      {on && src ? (
        <video src={src} poster={poster} title={title} controls autoPlay playsInline />
      ) : on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`} title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" className="fp-poster" onClick={() => setOn(true)} data-cursor="view" aria-label={`Play ${title}`}>
          <Image src={poster} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
          <span className="fp-btn" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg></span>
          <span className="fp-label label">Play the film</span>
        </button>
      )}
    </div>
  );
}
