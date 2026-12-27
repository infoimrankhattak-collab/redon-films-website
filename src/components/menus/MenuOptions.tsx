"use client";
import { Fragment, useEffect, useState } from "react";
import type { MenuProps } from "./shared";
import ScreeningRoom from "./ScreeningRoom";
import Viewfinder from "./Viewfinder";
import Dial360 from "./Dial360";
import Shutter from "./Shutter";
import EditSuite from "./EditSuite";
import FilmStrip from "./FilmStrip";
import { LightPicture, PlainList, SidePanel, SmallCard, TopSheet } from "./Simple";

const options: { name: string; text: string; Menu: (p: MenuProps) => React.ReactNode }[] = [
  { name: "Screening room", text: "Point at a word and the whole screen becomes that picture. The simplest to use, and it puts our photography first.", Menu: ScreeningRoom },
  { name: "Viewfinder", text: "The menu through a camera. Red focus brackets glide to your word while the rest falls out of focus. It pairs with the footer.", Menu: Viewfinder },
  { name: "360 dial", text: "A camera mode dial for Media 360. It turns to the page you point at, and the words always stay level.", Menu: Dial360 },
  { name: "Shutter", text: "Six blades close over the screen. The one you point at opens wide and turns to colour.", Menu: Shutter },
  { name: "Edit suite", text: "Every page is a clip on a timeline. The playhead jumps to it and the monitor shows it.", Menu: EditSuite },
  { name: "Film strip", text: "A strip of film you scroll, swipe or step through with the arrows. The frame in the gate lights up.", Menu: FilmStrip },
  { name: "Plain list", text: "Just the words, large, on black, with the studio's contact details in the corner.", Menu: PlainList },
  { name: "Side panel", text: "A panel slides in from the right and the page stays in view behind it.", Menu: SidePanel },
  { name: "Small card", text: "A small white card opens under the menu button. The quickest and quietest of all.", Menu: SmallCard },
  { name: "Top sheet", text: "A slim sheet drops from the top with every page in one row.", Menu: TopSheet },
  { name: "Light with picture", text: "A light page with a plain list and one picture that changes with the word.", Menu: LightPicture },
];
// The simpler ones come first; every option keeps the number it was first shown with.
const groups = [{ title: "Simpler menus", from: 6, to: 11 }, { title: "The first six", from: 0, to: 6 }];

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
        <h1 className="h2">Menus <em>to choose from.</em></h1>
        <p>Each one is live, with real links. Press &ldquo;Open full screen&rdquo; to see it the way a visitor would.</p>
      </div>
      {groups.map((g) => (
        <Fragment key={g.title}>
          <p className="mo-group">{g.title}</p>
          {options.slice(g.from, g.to).map(({ name, text, Menu }, k) => {
            const i = g.from + k;
            return (
              <section key={name} className="mo-opt" aria-label={`Option ${i + 1}: ${name}`}>
                <header><div><h2><span>{i + 1}</span>{name}</h2><p>{text}</p></div><button type="button" className="mo-open" onClick={() => setOpen(i)}>Open full screen</button></header>
                <div className="mx-box"><Menu onClose={() => {}} /></div>
              </section>
            );
          })}
        </Fragment>
      ))}
      {Full && <div className="mx-box mo-full" role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent><Full onClose={close} keys /></div>}
    </div>
  );
}
