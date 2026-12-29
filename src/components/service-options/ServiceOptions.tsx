"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { verticals } from "@/content/site";

// Preview only: designs for the services section. Never published to main.
const photos: Record<string, { src: string; alt: string; note: string; pos?: string }> = {
  film: { src: "/images/work/emirates/a380-flags.jpg", alt: "An Emirates A380 with the flags of Pakistan and the UAE at the cockpit windows", note: "Emirates", pos: "50% 60%" },
  communications: { src: "/images/work/connecting-pakistan/podcast-recording.jpg", alt: "A young woman at a microphone", note: "Connecting Pakistan", pos: "42% 50%" },
  design: { src: "/images/work/pta/pages.jpg", alt: "Pages of the PTA Annual Report 2026", note: "PTA Annual Report 2026", pos: "60% 50%" },
  print: { src: "/images/work/pta/stack.jpg", alt: "Printed copies of the PTA Annual Report 2026", note: "PTA Annual Report 2026", pos: "18% 50%" },
  digital: { src: "/images/service-options/our-website.webp", alt: "The Redon Films website on a screen", note: "Redon Films website", pos: "92% 50%" },
  events: { src: "/images/work/apt/arch-corridor.jpg", alt: "The lit arch corridor at the APT Symposium 2026", note: "APT Symposium 2026" },
  training: { src: "/images/work/sargodha/cable-making-demo-02.jpg", alt: "A trainer shows participants how to prepare a network cable", note: "Sargodha Workshop", pos: "70% 50%" },
};
const Pic = ({ slug, sizes }: { slug: string; sizes: string }) => {
  const p = photos[slug];
  return <Image src={p.src} alt={p.alt} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: p.pos }} />;
};
const Kicker = () => <span className="nx-kicker">RF / 02 <i aria-hidden="true" /> What we do</span>;

// 16. Seven project photos locked into one rectangle. Each tile opens to its services.
function Mosaic() {
  const [on, setOn] = useState<string | null>(null);
  return (
    <section className="nx sx">
      <header className="nx-head"><div><Kicker /><h2>Everything, <em>in one place.</em></h2></div><Link className="nx-cta" href="/contact">Discuss your project →</Link></header>
      <div className="sx-grid">
        {["film", "communications", "design", "events", "print", "digital", "training"].map((s) => {
          const v = verticals.find((x) => x.slug === s)!;
          return (
            <button key={s} type="button" className={`sx-tile sx-${s}${on === s ? " is-on" : ""}`} aria-expanded={on === s} onClick={() => setOn(on === s ? null : s)}>
              <Pic slug={s} sizes="(max-width: 900px) 100vw, 50vw" />
              <span className="sx-text"><strong>{v.name}</strong><span className="sx-list"><span>{v.services.join(", ")}</span></span></span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// 17. One full-screen picture at a time, with the seven services along the bottom. It plays by itself.
function BigScreen() {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);
  const play = seen && !held;
  const v = verticals[on];
  return (
    <section ref={root} className={`nx bs${play ? " is-playing" : ""}`}>
      {verticals.map((x, i) => <div key={x.slug} className={`bs-pic${i === on ? " is-on" : ""}`} aria-hidden={i !== on}><Pic slug={x.slug} sizes="100vw" /></div>)}
      <div className="bs-top"><Kicker /></div>
      <div className="bs-text" key={v.slug}>
        <h2>{v.name}</h2>
        <p className="bs-line">{v.line}</p>
        <p>{v.services.join(", ")}</p>
        <Link href="/contact">Discuss your project</Link>
      </div>
      <div className="bs-tabs">
        {verticals.map((x, i) => (
          <button key={x.slug} type="button" aria-pressed={i === on} className={i === on ? "is-on" : ""} onClick={() => { setHeld(true); setOn(i); }}>
            <i>{i === on && <b onAnimationEnd={() => setOn((on + 1) % verticals.length)} />}</i>{x.short}
          </button>
        ))}
      </div>
    </section>
  );
}

// 18. Seven wide cards that slide up and stack on top of each other while you scroll.
function Stack() {
  return (
    <section className="nx sk">
      <header className="nx-head"><div><Kicker /><h2>One brief, <em>seven crafts.</em></h2></div></header>
      {verticals.map((v, i) => (
        <article key={v.slug} className={`sk-card sk-${["ink", "red", "white"][i % 3]}`} style={{ top: `calc(var(--sk-top) + ${i * 12}px)` }}>
          <div className="sk-text">
            <span className="sk-n">{i + 1}</span>
            <div><h3>{v.name}</h3><p className="sk-line">{v.line}</p></div>
            <ul>{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="sk-pic"><Pic slug={v.slug} sizes="(max-width: 900px) 100vw, 50vw" /></div>
        </article>
      ))}
    </section>
  );
}

// 19. A streaming-style row: tall posters with giant numbers. The chosen one opens its details underneath.
function Posters() {
  const [on, setOn] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setOn(i);
    const r = row.current!, k = r.children[i] as HTMLElement;
    r.scrollTo({ left: k.offsetLeft - (r.clientWidth - k.offsetWidth) / 2, behavior: "smooth" });
  };
  const v = verticals[on];
  return (
    <section className="nx ps">
      <header className="nx-head">
        <div><Kicker /><h2>Now showing: <em>all seven.</em></h2></div>
        <div className="ps-arrows"><button type="button" aria-label="Previous service" disabled={on === 0} onClick={() => go(on - 1)}>←</button><button type="button" aria-label="Next service" disabled={on === 6} onClick={() => go(on + 1)}>→</button></div>
      </header>
      <div ref={row} className="ps-row">
        {verticals.map((x, i) => (
          <button key={x.slug} type="button" className={`ps-item${i === on ? " is-on" : ""}`} aria-pressed={i === on} onClick={() => go(i)}>
            <span className="ps-n" aria-hidden="true">{i + 1}</span>
            <span className="ps-poster"><Pic slug={x.slug} sizes="320px" /><strong>{x.short}</strong></span>
          </button>
        ))}
      </div>
      <div className="ps-info" key={v.slug}>
        <h3>{v.name}</h3><p>{v.services.join(", ")}</p><Link className="nx-cta" href="/contact">Discuss your project →</Link>
      </div>
    </section>
  );
}

const options = [
  { n: 16, name: "Mosaic", text: "Seven of your project photos in one block. Point at or tap a photo to see its services.", C: Mosaic },
  { n: 17, name: "Big screen", text: "One full-screen picture at a time, like a film streaming home page. It changes by itself, or choose a service at the bottom.", C: BigScreen },
  { n: 18, name: "Stacking cards", text: "Seven large cards slide up and stack as you scroll. Every service is in view, with nothing to click.", C: Stack },
  { n: 19, name: "Top seven", text: "Tall posters with giant numbers, like a top ten row. The poster you choose shows its services underneath.", C: Posters },
];

export default function ServiceOptions() {
  return (
    <div className="so-page">
      <header className="so-intro"><h1>Services section: four new designs</h1><p>Numbers 16 to 19 are new. Tell me the number you like, or which parts of two you would combine.</p></header>
      {options.map(({ n, name, text, C }) => (
        <div key={n} id={`option-${n}`}>
          <div className="so-tag"><b>{n}</b><div><strong>{name}</strong><p>{text}</p></div></div>
          <C />
        </div>
      ))}
    </div>
  );
}
