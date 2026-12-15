import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    openGraph: { title: `${p.name} · Redon Films`, description: p.summary, images: [{ url: p.image }] },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header style={{ padding: "180px var(--pad) 56px", display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 }}>
          <span className="label" style={{ color: "var(--red)" }}>{p.code} · {p.client}</span>
          <Link href="/#work" className="label underline-link" style={{ fontSize: 13 }}>← All stories</Link>
        </div>
        <h1 className="h2" data-reveal style={{ fontSize: "clamp(48px, 7vw, 112px)", maxWidth: 1200 }}>
          {p.featured ? p.name : p.title}
        </h1>
        <p style={{ margin: 0, fontSize: 20, lineHeight: 1.5, color: "var(--soft)", maxWidth: 720 }}>{p.summary}</p>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {p.tags.map((t) => (
            <li key={t} className="label" style={{ fontSize: 12, padding: "8px 14px", border: "1px solid var(--line)", borderRadius: 999 }}>{t}</li>
          ))}
        </ul>
      </header>

      <section style={{ padding: "0 var(--pad)" }}>
        {p.youtubeId ? (
          <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: 4, overflow: "hidden", background: "var(--tile)" }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}?rel=0&modestbranding=1`}
              title={`${p.name} film`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
          </div>
        ) : (
          <div className="zoom" style={{ position: "relative", aspectRatio: "21 / 9" }}>
            <Image src={p.image} alt={p.imageAlt} fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        )}
      </section>

      <section className="section" style={{ display: "flex", flexWrap: "wrap", gap: 56 }}>
        <aside style={{ flex: "1 1 260px", maxWidth: 360, display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="label" style={{ color: "var(--muted)" }}>The collaboration</span>
            <span style={{ fontSize: 18 }}>{p.client}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="label" style={{ color: "var(--muted)" }}>The discipline</span>
            <span style={{ fontSize: 18 }}>{p.discipline}</span>
          </div>
          {p.facts?.map((f) => (
            <div key={f.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="label" style={{ color: "var(--muted)" }}>{f.label}</span>
              <span className="display" style={{ fontSize: 36 }}>{f.value}</span>
            </div>
          ))}
          {p.youtubeId && (
            <a href={`https://www.youtube.com/watch?v=${p.youtubeId}`} target="_blank" rel="noopener noreferrer" className="underline-link" style={{ alignSelf: "flex-start" }}>Watch on YouTube ↗</a>
          )}
        </aside>
        <div style={{ flex: "999 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 28 }}>
          <h2 className="h2" style={{ fontSize: "clamp(36px, 4vw, 56px)" }}>Behind <em>the story.</em></h2>
          {p.body.map((para, i) => (
            <p key={i} data-reveal style={{ margin: 0, fontSize: 19, lineHeight: 1.7, color: "var(--soft)", maxWidth: 760 }}>{para}</p>
          ))}
          {p.quote && (
            <blockquote data-reveal style={{ margin: "24px 0 0", paddingLeft: 0, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.15, color: "var(--bone)" }}>
              &ldquo;{p.quote}&rdquo;
            </blockquote>
          )}
        </div>
      </section>

      {p.youtubeId && (
        <section style={{ padding: "0 var(--pad) 120px" }}>
          <div className="zoom" style={{ position: "relative", aspectRatio: "21 / 9" }}>
            <Image src={p.image} alt={p.imageAlt} fill sizes="100vw" style={{ objectFit: "cover", scale: 1.18 }} data-parallax />
          </div>
        </section>
      )}

      <Link href={`/work/${next.slug}`} className="card" data-cursor="view"
        style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center", justifyContent: "space-between", padding: "80px var(--pad)", borderTop: "1px solid var(--line)", background: "var(--ink-2)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: "1 1 400px" }}>
          <span className="label" style={{ color: "var(--red)" }}>The next story · {next.client}</span>
          <span className="h2" style={{ fontSize: "clamp(40px, 5vw, 80px)" }}>{next.featured ? next.name : next.title}</span>
        </div>
        <div className="zoom" style={{ position: "relative", flex: "0 1 420px", aspectRatio: "16 / 9" }}>
          <Image src={next.image} alt={next.imageAlt} fill sizes="420px" style={{ objectFit: "cover" }} />
        </div>
      </Link>
    </article>
  );
}
