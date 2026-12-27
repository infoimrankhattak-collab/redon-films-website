"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import SocialIcons from "../SocialIcons";
import { menu, Pic, Top, useArrows, type MenuProps } from "./shared";

// The page behind, for menus that only cover part of it. A picture of our homepage, used on the options page only.
function Behind({ onClose }: MenuProps) {
  return (
    <button type="button" className="mb-behind" onClick={onClose} aria-label="Close menu" tabIndex={-1}>
      <Image className="d" src="/images/menu-options/home-d.jpg" alt="" fill sizes="100vw" /><Image className="m" src="/images/menu-options/home-m.jpg" alt="" fill sizes="100vw" />
    </button>
  );
}

function Contact() {
  return (
    <div className="ms-contact">
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
      <SocialIcons />
    </div>
  );
}

const Links = ({ onClose, sub }: MenuProps & { sub?: boolean }) => (
  <nav aria-label="Menu" className="ms-links">{menu.map((m) => <Link key={m.n} href={m.href} onClick={onClose}><span>{m.label}</span>{sub && <small>{m.sub}</small>}</Link>)}</nav>
);

// Option 7: just the words, on black.
export function PlainList({ onClose }: MenuProps) {
  return <div className="mx ms-plain"><Top onClose={onClose} /><Links onClose={onClose} /><Contact /></div>;
}

// Option 8: a panel from the right; the page stays in view.
export function SidePanel({ onClose }: MenuProps) {
  return <div className="mx ms-side"><Behind onClose={onClose} /><div className="ms-panel"><Top onClose={onClose} /><Links onClose={onClose} /><Contact /></div></div>;
}

// Option 9: a small card under the menu button.
export function SmallCard({ onClose }: MenuProps) {
  return (
    <div className="mx ms-card"><Behind onClose={onClose} />
      <div className="ms-panel"><button type="button" className="mx-x" onClick={onClose} aria-label="Close menu"><svg width="18" height="18" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 3l16 16" /><path d="M19 3L3 19" /></svg></button><Links onClose={onClose} /></div>
    </div>
  );
}

// Option 10: a slim sheet that drops from the top with every page in one row.
export function TopSheet({ onClose }: MenuProps) {
  return <div className="mx ms-sheet"><Behind onClose={onClose} /><div className="ms-panel"><Top onClose={onClose} /><Links onClose={onClose} sub /></div></div>;
}

// Option 11: light, with one picture that changes with the word.
export function LightPicture({ onClose, keys }: MenuProps) {
  const [on, setOn] = useState(1);
  useArrows(keys, setOn);
  return (
    <div className="mx ms-light">
      <div className="ms-bar"><Top onClose={onClose} /></div>
      <nav aria-label="Menu" className="ms-links">{menu.map((m, i) => <Link key={m.n} href={m.href} onClick={onClose} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={i === on ? "is-on" : undefined}><span>{m.label}</span></Link>)}</nav>
      <div className="ms-pic" aria-hidden="true">{menu.map((m, i) => <span key={m.n} className={i === on ? "is-on" : undefined}><Pic m={m} sizes="45vw" /></span>)}</div>
    </div>
  );
}
