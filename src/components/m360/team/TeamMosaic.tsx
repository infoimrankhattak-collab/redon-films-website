"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Person } from "@/content/site";
import { Portrait } from "./shared";

// A tight mosaic. No gaps, all black and white; hover (or tap on a phone) turns a tile red
// and slides in the name, role and a short profile.
// cutout: lay a background-free copy of each photo on top, so only the backdrop turns red.
export default function TeamMosaic({ team, cutout = false }: { team: Person[]; cutout?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className={`tm${cutout ? " tm--cut" : ""}`}>
      {team.map((p, i) => (
        <li key={p.name} className={`tm-tile${open === i ? " is-open" : ""}`}>
          <button type="button" className="tm-hit" aria-expanded={open === i} aria-label={`${p.name}, ${p.role}. Show profile`} onClick={() => setOpen(open === i ? null : i)} />
          <Portrait p={p} sizes="(max-width: 900px) 50vw, 25vw" />
          {cutout && p.photo && <Image className="tm-cutimg" src={p.photo.replace("/team/", "/team/cutouts/")} alt="" aria-hidden="true" fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} />}
          <span className="tm-no label">{String(i + 1).padStart(2, "0")}</span>
          <div className="tm-cap">
            <strong className="display">{p.name}</strong>
            <span className="tm-role">{p.role}</span>
            <p className="tm-bio">{p.profile ?? p.bio}</p>
          </div>
        </li>
      ))}
      {/* Fills the last cell so the block ends square on computers (5 across) and phones (2 across). */}
      {team.length % 2 === 1 && (
        <li className="tm-tile tm-join">
          <Link href="/contact"><span className="display">Work<br />with us</span><span className="tm-arrow" aria-hidden="true">→</span></Link>
        </li>
      )}
    </ul>
  );
}
