"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PlayIcon, ReelModal } from "@/components/m360/reel/shared";

// Preview only: hero designs built around the 2026 showreel. Never published to main.
type P = { play: () => void };
const dir = "/video/hero-options";

// A short silent loop. It plays only while it is on screen, and stays a still picture with reduced motion.
function Loop({ name, phone, className = "" }: { name: string; phone?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} poster={`${dir}/${name}.jpg`} muted loop playsInline preload="metadata" aria-hidden="true">
      {phone && <source src={`${dir}/${phone}.mp4`} type="video/mp4" media="(max-width: 700px)" />}
      <source src={`${dir}/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
const Reel = ({ className }: { className?: string }) => <Loop name="reel" phone="reel-phone" className={className} />;
const Buttons = ({ play }: P) => (
  <div className="ho-ctas">
    <button type="button" className="btn btn-red" onClick={play}><PlayIcon size={15} /> Watch the showreel</button>
    <Link href="/contact" className="btn btn-line">Start a project</Link>
  </div>
);
const Sub = () => <p className="ho-sub">Films, campaigns, design, print, digital, events and trainings from one team in Islamabad.</p>;

// 1. The film fills the whole screen, with one line over it.
function FullScreen({ play }: P) {
  return (
    <section className="ho fs">
      <Reel className="ho-fill" />
      <div className="fs-text">
        <h2>We make <em>you feel.</em></h2>
        <div><Sub /><Buttons play={play} /></div>
      </div>
    </section>
  );
}

// 2. MEDIA 360 is cut out of black, and the film plays inside the letters.
function InLetters({ play }: P) {
  return (
    <section className="ho il">
      <div className="il-film">
        <Reel className="ho-fill" />
        <h2 className="il-mask display"><span>Media</span> <span>360</span></h2>
      </div>
      <div className="il-foot"><p className="ho-line">Ideas to <em>impact.</em></p><div><Sub /><Buttons play={play} /></div></div>
    </section>
  );
}

// 3. The red dot of today's hero becomes a lens. Scrolling opens it until the film fills the screen.
function DotOpens({ play }: P) {
  const sec = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const film = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      raf = 0;
      const s = sec.current!, box = s.firstElementChild!.getBoundingClientRect(), d = dot.current!.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / (s.offsetHeight - innerHeight) * 1.25));
      const e = p * p * (3 - 2 * p), x = d.left - box.left + d.width / 2, y = d.top - box.top + d.height / 2;
      const full = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 4;
      film.current!.style.clipPath = `circle(${d.width / 2 + (full - d.width / 2) * e}px at ${x}px ${y}px)`;
      s.style.setProperty("--p", String(p));
      s.classList.toggle("is-open", p > 0.8);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw(); document.fonts.ready.then(ask);
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, []);
  return (
    <section ref={sec} className="do">
      <div className="ho do-stick">
        <h2 className="do-title display"><span className="ho-sr">Media 360</span><span aria-hidden="true">Media</span> <span aria-hidden="true" className="do-36">36<span ref={dot} className="do-dot" /></span></h2>
        <div className="do-foot"><p className="ho-line">Ideas to <em>impact.</em></p><div><Sub /><Buttons play={play} /></div></div>
        <div ref={film} className="do-film">
          <Reel className="ho-fill" />
          <div className="do-end"><p className="ho-line">We make <em>you feel.</em></p><button type="button" className="btn btn-red" onClick={play}><PlayIcon size={15} /> Watch the showreel</button></div>
        </div>
      </div>
    </section>
  );
}

// 4. A wide cinema screen on red, with the headline crossing its edges.
function RedScreen({ play }: P) {
  return (
    <section className="ho rs">
      <div className="rs-stage">
        <h2 className="display"><span className="rs-a">We make</span><span className="rs-b">you feel.</span></h2>
        <button type="button" className="rs-film" onClick={play} aria-label="Watch the showreel with sound"><Reel /><span className="rs-play"><PlayIcon size={24} /></span></button>
      </div>
      <div className="rs-foot"><Sub /><Link href="/contact" className="btn rs-btn">Start a project</Link></div>
    </section>
  );
}

// 5. Five tall screens, one for each side of the work. The one you point at opens wider.
const strips = [["films", "Films"], ["communications", "Communications"], ["print", "Print"], ["events", "Events"], ["trainings", "Trainings"]];
function FiveScreens({ play }: P) {
  return (
    <section className="ho ho5">
      <div className="ho5-row">{strips.map(([k, label]) => <Link key={k} href={`/#v-${k === "films" ? "film" : k === "trainings" ? "training" : k}`}><Loop name={k} /><span>{label}</span></Link>)}</div>
      <div className="ho5-foot"><h2>One team. <em>Every screen.</em></h2><Buttons play={play} /></div>
    </section>
  );
}

const options = [
  { name: "Full-screen film", text: "Your showreel footage fills the screen, with one short line over it.", C: FullScreen },
  { name: "Film inside the letters", text: "MEDIA 360 in giant letters, with the film playing inside them.", C: InLetters },
  { name: "The dot opens", text: "Close to today's hero. The film plays inside the round dot, and it opens to the full screen as you scroll.", C: DotOpens },
  { name: "Cinema on red", text: "A wide cinema screen on Redon red, with the headline crossing its edges.", C: RedScreen },
  { name: "Five screens", text: "Films, communications, print, events and trainings, all playing side by side. Point at one to open it wider.", C: FiveScreens },
];

export default function HeroOptions() {
  const [open, setOpen] = useState(false);
  const play = () => setOpen(true);
  return (
    <div className="ho-page">
      <header className="ho-intro"><h1>Hero: five new designs</h1><p>All of them use real shots from your 2026 showreel, without sound. Watch the showreel plays the full film. Tell me the number you like.</p></header>
      {options.map(({ name, text, C }, i) => (
        <div key={name} id={`option-${i + 1}`}>
          <div className="ho-tag"><b>{i + 1}</b><div><strong>{name}</strong><p>{text}</p></div></div>
          <C play={play} />
        </div>
      ))}
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
