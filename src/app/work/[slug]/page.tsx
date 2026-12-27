import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, verticals } from "@/content/site";
import ProjectHero from "@/components/m360/ProjectHero";
import FilmPlayer from "@/components/m360/FilmPlayer";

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
  const used = verticals.filter((v) => p.disciplines.includes(v.key));

  return (
    <article className="pp">
      <ProjectHero image={p.image} alt={p.imageAlt} client={p.client} title={p.name} code={p.code} />

      <section className="pp-intro">
        <p className="pp-lead" data-reveal>{p.summary}</p>
        <dl className="pp-meta">
          <div><dt className="label">Client</dt><dd>{p.client}</dd></div>
          <div><dt className="label">Discipline</dt><dd>{p.discipline}</dd></div>
          {p.facts?.map((f) => <div key={f.label}><dt className="label">{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </section>

      {p.youtubeId && (
        <section className="pp-film"><FilmPlayer id={p.youtubeId} poster={p.image} title={`${p.name} film`} /></section>
      )}

      <section className="pp-story">
        <div className="pp-story-head">
          <span className="label" style={{ color: "var(--red)" }}>The story</span>
          <h2 className="h2">Behind <em>the work.</em></h2>
        </div>
        <div className="pp-body">
          {p.body.map((para, i) => <p key={i} data-reveal>{para}</p>)}
          {p.quote && <blockquote data-reveal>&ldquo;{p.quote}&rdquo;</blockquote>}
          <ul className="pp-tags">{p.tags.map((t) => <li key={t} className="label">{t}</li>)}</ul>
        </div>
      </section>

      {p.scope && (
        <section className="pp-scope" aria-labelledby="pp-s">
          <div className="pp-scope-head">
            <span className="label" style={{ color: "var(--red)" }}>{p.scopeHead?.label ?? "From scratch"}</span>
            <h2 id="pp-s" className="h2">{p.scopeHead?.title ?? "What we"} <em>{p.scopeHead?.em ?? "built."}</em></h2>
            <p>{p.scopeHead?.text ?? `${p.scope.length} parts, one team, from the first sketch to the final report.`}</p>
          </div>
          <ol className="pp-steps">
            {p.scope.map((st, n) => (
              <li key={st.title} className={`pp-step${st.photos.length > 1 ? " has-two" : ""}`}>
                <div className="pp-step-txt" data-reveal>
                  <span className="pp-step-n display">{String(n + 1).padStart(2, "0")}</span>
                  <h3 className="display">{st.title}</h3>
                  <p>{st.text}</p>
                  {st.points && <ul>{st.points.map((t) => <li key={t}>{t}</li>)}</ul>}
                </div>
                <div className="pp-step-pics">
                  {st.photos.map((ph) => (
                    <figure key={ph.src}><Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(max-width: 900px) 100vw, 40vw" /></figure>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {p.results && (
        <section className="pp-results" aria-label="By the numbers">
          {p.results.map((r) => <div key={r.label}><span className="display">{r.value}</span><span className="label">{r.label}</span></div>)}
        </section>
      )}

      {p.gallery && (
        <section className="pp-gallery" aria-labelledby="pp-g">
          <div className="pp-gallery-head">
            <span className="label" style={{ color: "var(--red)" }}>{p.galleryHead?.label ?? "From the event"}</span>
            <h2 id="pp-g" className="h2">{p.galleryHead?.title ?? "More from"} <em>{p.galleryHead?.em ?? "the days."}</em></h2>
          </div>
          <ul>
            {p.gallery.map((g) => (
              <li key={g.src}><Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></li>
            ))}
          </ul>
        </section>
      )}

      <section className="pp-media360" aria-labelledby="pp-m">
        <h2 id="pp-m" className="label">Media 360 · Disciplines on this project</h2>
        <ul>
          {verticals.map((v) => {
            const on = p.disciplines.includes(v.key);
            return (
              <li key={v.key} className={on ? "is-on" : undefined}>
                <Link href={`/#v-${v.slug}`}><b className="display">{v.key}</b><span>{v.name}</span></Link>
              </li>
            );
          })}
        </ul>
        <p>{used.length} of 7 disciplines, delivered by one team.</p>
      </section>

      <Link href={`/work/${next.slug}`} className="pp-next" data-cursor="view">
        <Image src={next.image} alt={next.imageAlt} fill sizes="100vw" style={{ objectFit: "cover" }} />
        <span className="pp-next-shade" aria-hidden="true" />
        <span className="pp-next-text">
          <span className="label">Next project · {next.client}</span>
          <span className="display pp-next-title">{next.name}</span>
        </span>
      </Link>
      <div className="pp-all"><Link href="/work" className="underline-link">← All work</Link></div>
    </article>
  );
}
