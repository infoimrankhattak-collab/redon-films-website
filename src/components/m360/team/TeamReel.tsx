"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

gsap.registerPlugin(ScrollTrigger);

// Option O: the section pins and your scroll drives a sideways pan across tall portraits, with a giant "THE CREW" moving slower behind them.
export default function TeamReel({ team }: { team: Person[] }) {
  const sec = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const back = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth;
      gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: () => "+=" + dist(), pin: true, pinSpacing: true, scrub: 0.6, invalidateOnRefresh: true } })
        .to(track.current, { x: () => -dist(), ease: "none" }, 0)
        .to(back.current, { xPercent: -30, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={sec} className="rl">
      <span ref={back} className="rl-back display" aria-hidden="true">The crew · The crew ·</span>
      <ul ref={track} className="rl-track">
        {team.map((p, i) => (
          <li key={p.name} className="rl-item">
            <div className="rl-pic"><Portrait p={p} sizes="(max-width: 900px) 70vw, 26vw" /></div>
            <div className="rl-cap">
              <span className="label rl-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="display rl-name">{p.name}</span>
              <span className="rl-role">{p.role}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
