"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { reel } from "./reel";

// Option D: a clapperboard. It snaps shut on load, and each click is a new take.
export default function SlateHero() {
  const [take, setTake] = useState(1);
  const [shut, setShut] = useState(false);
  const [flash, setFlash] = useState(0);
  const [date, setDate] = useState("");

  const clap = () => {
    setShut(false);
    setTimeout(() => { setShut(true); setFlash((f) => f + 1); setTake((t) => t + 1); }, 260);
  };

  useEffect(() => {
    const d = new Date();
    setDate(`${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`);
    const t = setTimeout(() => { setShut(true); setFlash(1); }, 900);
    return () => clearTimeout(t);
  }, []);

  const still = reel[(take - 1) % reel.length];

  return (
    <section className="optD">
      {reel.map((r) => (
        <div key={r.src} className={`opt-still optD-bg${r.src === still.src ? " is-on" : ""}`}><Image src={r.src} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} /></div>
      ))}
      <div key={flash} className={flash ? "optD-flash" : ""} aria-hidden="true" />
      <button type="button" className="optD-slate" onClick={clap} aria-label="Clap for the next take">
        <span className={`optD-stick${shut ? " is-shut" : ""}`} aria-hidden="true" />
        <span className="optD-hinge" aria-hidden="true" />
        <span className="optD-body">
          <span className="optD-row"><span>Prod.</span><b>Redon Films</b></span>
          <span className="display optD-title">We make<br />you <em>feel.</em></span>
          <span className="optD-cells">
            <span><small>Scene</small><b>01</b></span>
            <span><small>Take</small><b>{String(take).padStart(2, "0")}</b></span>
            <span><small>Roll</small><b>A-07</b></span>
          </span>
          <span className="optD-cells optD-foot">
            <span><small>Now rolling</small><b>{still.tag}</b></span>
            <span><small>Date</small><b>{date}</b></span>
          </span>
        </span>
      </button>
      <p className="optD-hint label">Click the slate for the next take</p>
    </section>
  );
}
