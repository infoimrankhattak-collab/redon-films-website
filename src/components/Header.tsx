"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { menu } from "@/content/site";
import SocialIcons from "./SocialIcons";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 20, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "center", padding: "28px var(--pad)" }}>
        <Link href="/" aria-label="Redon Films home">
          <Image src="/images/redon-logo.png" alt="Redon Films" width={104} height={40} priority style={{ height: 40, width: "auto" }} />
        </Link>
        <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", fontSize: 14, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          <span className="hide-sm" style={{ display: "flex", gap: 28 }}>
            <Link href="/#work">Work</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#studio">Studio</Link>
            <Link href="/#team">Team</Link>
          </span>
          <span className="hide-sm"><SocialIcons /></span>
          <Link href="/#contact" style={{ padding: "12px 20px", border: "1px solid var(--bone)", borderRadius: 999 }}>Let&apos;s talk</Link>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}
            style={{ width: 48, height: 48, borderRadius: "50%", border: "none", background: "var(--red)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <span aria-hidden="true" style={{ width: 20, height: 2, background: "var(--ink)" }} />
            <span aria-hidden="true" style={{ width: 20, height: 2, background: "var(--ink)" }} />
          </button>
        </nav>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent
          style={{ position: "fixed", inset: 0, zIndex: 70, background: "var(--red)", color: "var(--ink)", overflowY: "auto", display: "flex", flexDirection: "column", padding: "28px var(--pad) 24px", animation: "menu-in .5s cubic-bezier(.2,.7,.1,1)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, paddingBottom: 24, borderBottom: "1px solid rgba(10,10,10,.35)" }}>
            <Image src="/images/redon-logo.png" alt="Redon Films" width={146} height={56} style={{ height: 56, width: "auto" }} />
            <div className="label" style={{ display: "flex", flexWrap: "wrap", gap: 32, color: "var(--bone)", letterSpacing: "0.14em" }}>
              <span>Film · Culture · Impact</span><span>Islamabad / Worldwide</span>
            </div>
            <button type="button" onClick={close} aria-label="Close menu"
              style={{ width: 56, height: 56, borderRadius: "50%", border: "1.5px solid var(--ink)", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 3l16 16" /><path d="M19 3L3 19" /></svg>
            </button>
          </div>
          <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: "40px 64px", paddingTop: 28 }}>
            <div style={{ flex: "1 1 280px", maxWidth: 460, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                <span className="label" style={{ letterSpacing: "0.14em" }}>Menu / RF</span>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "clamp(30px, 3vw, 44px)", lineHeight: 1.05, letterSpacing: "-0.035em" }}>
                  We make you feel.<br /><em className="serif">Independent spirit, complete production.</em>
                </p>
              </div>
              <Link href="/#contact" onClick={close} className="label" style={{ alignSelf: "flex-start", fontWeight: 600, fontSize: 14, letterSpacing: "0.14em", borderBottom: "2px solid var(--ink)", paddingBottom: 6 }}>Start a project ↗</Link>
            </div>
            <nav aria-label="Menu" style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column", borderTop: "1px solid rgba(10,10,10,.35)" }}>
              {menu.map((m) => (
                <Link key={m.n} href={m.href} onClick={close} className="menu-row"
                  style={{ display: "grid", gridTemplateColumns: "64px minmax(0,1fr) auto", alignItems: "center", gap: 24, padding: "18px 0", borderBottom: "1px solid rgba(10,10,10,.35)" }}>
                  <span style={{ fontSize: 14, letterSpacing: "0.08em" }}>{m.n}</span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span className="menu-label" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(56px, 8vw, 128px)", lineHeight: 0.85, letterSpacing: "-0.01em", transition: "color .3s" }}>{m.label}</span>
                    <span className="label" style={{ letterSpacing: "0.14em" }}>{m.sub}</span>
                  </span>
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M8 56L56 8" /><path d="M22 8h34v34" /></svg>
                </Link>
              ))}
            </nav>
          </div>
          <div className="label" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, marginTop: 28, paddingTop: 16, borderTop: "1px solid rgba(10,10,10,.35)", letterSpacing: "0.14em" }}>
            <span>Stories that go somewhere</span><span>Redon Films © 2026</span>
          </div>
        </div>
      )}
    </>
  );
}
