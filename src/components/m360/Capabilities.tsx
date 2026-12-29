import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { verticals } from "@/content/site";
import { disciplineHref } from "@/lib/disciplines";

// One picture from our own work for each discipline. Digital shows this website.
const photos: Record<string, { src: string; alt: string; pos?: string }> = {
  film: { src: "/images/work/emirates/a380-flags.jpg", alt: "An Emirates A380 with the flags of Pakistan and the UAE at the cockpit windows", pos: "50% 60%" },
  communications: { src: "/images/work/connecting-pakistan/podcast-recording.jpg", alt: "A young woman at a microphone", pos: "42% 50%" },
  design: { src: "/images/work/pta/pages.jpg", alt: "Pages of the PTA Annual Report 2026", pos: "60% 50%" },
  print: { src: "/images/work/pta/stack.jpg", alt: "Printed copies of the PTA Annual Report 2026", pos: "18% 50%" },
  digital: { src: "/images/services/digital.webp", alt: "The Redon Films website on a computer and a phone", pos: "92% 50%" },
  events: { src: "/images/work/apt/arch-corridor.jpg", alt: "The lit arch corridor at the APT Symposium 2026" },
  training: { src: "/images/work/sargodha/cable-making-demo-02.jpg", alt: "A trainer shows participants how to prepare a network cable", pos: "70% 50%" },
};
const colours = ["ink", "red", "white"];

// RF / 02 · What we do. Seven wide cards that slide up and stack on each other while the page scrolls.
export default function Capabilities() {
  return (
    <section id="capabilities" className="sk" aria-labelledby="sk-h">
      <header className="sk-head">
        <span className="sk-kicker">RF / 02 <i aria-hidden="true" /> What we do</span>
        <h2 id="sk-h">One brief, <em>seven crafts.</em></h2>
      </header>
      {verticals.map((v, i) => {
        const p = photos[v.slug];
        return (
          <Fragment key={v.slug}>
            {/* The card itself sticks to the window, so links such as /#v-print need a fixed point to scroll to. */}
            <span id={`v-${v.slug}`} className="sk-anchor" />
            <article className={`sk-card sk-${colours[i % 3]}`} style={{ top: `calc(var(--sk-top) + ${i * 12}px)` }}>
              <div className="sk-text">
                <span className="sk-n" aria-hidden="true">{i + 1}</span>
                <div><h3><Link href={disciplineHref(v.key)}>{v.name}</Link></h3><p>{v.line}</p></div>
                <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
              <div className="sk-pic"><Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: p.pos }} /></div>
            </article>
          </Fragment>
        );
      })}
    </section>
  );
}
