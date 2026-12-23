"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { verticals } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

// What the APT Symposium 2026 needed, from the project write-up.
const outputs = [
  { k: "C", t: "An identity for #APT2026", d: "The symposium identity and an Islamabad cityscape artwork, carried onto every surface." },
  { k: "F", t: "Three days, eleven sessions", d: "Opening ceremony and sessions for delegates from across the Asia-Pacific, staged at the Serena Hotel." },
  { k: "F", t: "Venue branding, lobby to stage", d: "Branding corner, logo wall, stage and screens, built around one look." },
  { k: "A", t: "Every session on camera", d: "Photo and video coverage of the ceremony, the panels and the people." },
  { k: "B", t: "Media and social reach", d: "Coverage and social content that took the conversation beyond the room." },
  { k: "C", t: "The report book", d: "A full report covering every session, the media coverage and the social reach." },
];

export default function OneBrief() {
  const list = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const items = list.current!.querySelectorAll<HTMLElement>("li:not(.ob-cta)");
    const triggers = [...items].map((el, i) =>
      ScrollTrigger.create({ trigger: el, start: "top 62%", end: "bottom 62%", onToggle: (s) => s.isActive && setStep(i), onLeaveBack: () => i === 0 && setStep(-1) }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const lit = new Set(outputs.slice(0, step + 1).map((o) => o.k));
  const used = new Set(outputs.map((o) => o.k));

  return (
    <section id="one-brief" className="ob" aria-labelledby="ob-h">
      <div className="ob-head">
        <span className="label" style={{ color: "var(--red)" }}>Case · APT Symposium 2026</span>
        <h2 id="ob-h" className="h2" data-reveal>One brief.<br /><em>{used.size} disciplines, one symposium.</em></h2>
      </div>
      <div className="ob-grid">
        <div className="ob-stick">
          <figure className="ob-fig" data-img-reveal>
            <Image src="/images/work/apt/branding-corner.jpg" alt="#APT2026 branding corner at the Serena Hotel, Islamabad" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            <span className="ob-shade" aria-hidden="true" />
            <figcaption>
              <span className="label">Asia-Pacific Telecommunity × Universal Service Fund</span>
              <span className="display ob-count">{String(Math.max(0, step + 1)).padStart(2, "0")}<small>/{String(outputs.length).padStart(2, "0")}</small></span>
            </figcaption>
          </figure>
          <ul className="ob-keys" aria-label="Disciplines used">
            {verticals.map((v) => (
              <li key={v.key} className={`${lit.has(v.key) ? "is-lit" : ""}${used.has(v.key) ? "" : " is-unused"}`} title={v.name}>
                <b>{v.key}</b><span>{v.short === "Communications" ? "Comms" : v.short}</span>
              </li>
            ))}
          </ul>
        </div>
        <ol ref={list} className="ob-list">
          {outputs.map((o, i) => (
            <li key={i} className={i <= step ? "is-on" : undefined}>
              <span className="ob-k">{o.k}</span>
              <div>
                <h3>{o.t}</h3>
                <p>{o.d}</p>
              </div>
            </li>
          ))}
          <li className="ob-cta"><Link href="/work/apt-symposium-2026" className="btn btn-red">See the full project</Link></li>
        </ol>
      </div>
    </section>
  );
}
