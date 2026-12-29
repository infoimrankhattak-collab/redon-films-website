import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: { absolute: "Page not found | Redon Films" }, description: "This page doesn't exist or has moved. Find our work, services and contact details here." };

export default function NotFound() {
  return (
    <section style={{ minHeight: "80vh", padding: "200px var(--pad) 120px", display: "flex", flexDirection: "column", gap: 24 }}>
      <span className="label" style={{ color: "var(--red)" }}>404 · Off the reel</span>
      <h1 className="h2">This scene <em>didn&apos;t make the cut.</em></h1>
      <p style={{ margin: 0, maxWidth: 560, fontSize: 18, lineHeight: 1.6, color: "var(--soft)" }}>The page has moved or never existed. Try one of these instead.</p>
      <nav aria-label="Helpful pages" style={{ display: "flex", flexWrap: "wrap", gap: 28 }}>
        <Link href="/" className="underline-link">Homepage →</Link>
        <Link href="/work" className="underline-link">Our work →</Link>
        <Link href="/services" className="underline-link">Services →</Link>
        <Link href="/contact" className="underline-link">Contact us →</Link>
      </nav>
    </section>
  );
}
