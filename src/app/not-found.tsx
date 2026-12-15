import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ minHeight: "80vh", padding: "200px var(--pad) 120px", display: "flex", flexDirection: "column", gap: 24 }}>
      <span className="label" style={{ color: "var(--red)" }}>404 · Off the reel</span>
      <h1 className="h2">This scene <em>didn&apos;t make the cut.</em></h1>
      <Link href="/" className="underline-link" style={{ alignSelf: "flex-start" }}>Back to the homepage →</Link>
    </section>
  );
}
