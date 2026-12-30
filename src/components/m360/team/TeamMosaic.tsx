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
      {cutout && (
        <li className="tm-end">
          <Link href="/contact">
            <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="20" cy="20" r="4" fill="currentColor" /></svg>
            <div><strong className="display">And your story</strong><br /><span>Work with us →</span></div>
          </Link>
        </li>
      )}
    </ul>
  );
}
