"use client";
import { useEffect, useState } from "react";
import type { MenuProps } from "./shared";
import ScreeningRoom from "./ScreeningRoom";
import Viewfinder from "./Viewfinder";
import Dial360 from "./Dial360";
import Shutter from "./Shutter";
import EditSuite from "./EditSuite";
import FilmStrip from "./FilmStrip";

const options: { name: string; text: string; Menu: (p: MenuProps) => React.ReactNode }[] = [
  { name: "Screening room", text: "Point at a word and the whole screen becomes that picture. The simplest to use, and it puts our photography first.", Menu: ScreeningRoom },
  { name: "Viewfinder", text: "The menu through a camera. Red focus brackets glide to your word while the rest falls out of focus. It pairs with the footer.", Menu: Viewfinder },
  { name: "360 dial", text: "A camera mode dial for Media 360. It turns to the page you point at, and the words always stay level.", Menu: Dial360 },
  { name: "Shutter", text: "Six blades close over the screen. The one you point at opens wide and turns to colour.", Menu: Shutter },
  { name: "Edit suite", text: "Every page is a clip on a timeline. The playhead jumps to it and the monitor shows it.", Menu: EditSuite },
  { name: "Film strip", text: "A strip of film you scroll, swipe or step through with the arrows. The frame in the gate lights up.", Menu: FilmStrip },
];

export default function MenuOptions() {
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [open]);
  const Full = open === null ? null : options[open].Menu;
  return (
    <div className="mo">
      <div className="mo-head">
        <h1 className="h2">Six menus <em>to choose from.</em></h1>
        <p>Each one is live, with real links. Press &ldquo;Open full screen&rdquo; to see it the way a visitor would.</p>
      </div>
      {options.map(({ name, text, Menu }, i) => (
        <section key={name} className="mo-opt" aria-label={`Option ${i + 1}: ${name}`}>
          <header><div><h2><span>{i + 1}</span>{name}</h2><p>{text}</p></div><button type="button" className="mo-open" onClick={() => setOpen(i)}>Open full screen</button></header>
          <div className="mx-box"><Menu onClose={() => {}} /></div>
        </section>
      ))}
      {Full && <div className="mx-box mo-full" role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent><Full onClose={close} keys /></div>}
    </div>
  );
}
