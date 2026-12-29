import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ClosingCta from "@/components/m360/ClosingCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { ArticleCards, ProjectCards } from "@/components/seo/Cards";
import Faqs from "@/components/seo/Faqs";
import JsonLd from "@/components/seo/JsonLd";
import Rich from "@/components/seo/Rich";
import { articleBySlug, articles, type Article, type Block } from "@/content/insights";
import { serviceBySlug } from "@/content/services";
import { articleNode, breadcrumbs, pageMeta, projectsBySlug, slugOf, webPage } from "@/lib/seo";

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

const seoOf = (a: Article) => ({ path: `/insights/${a.slug}/`, title: a.seoTitle, description: a.description, image: a.image, imageAlt: a.imageAlt });
const day = (d: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  return a ? pageMeta({ ...seoOf(a), article: a }) : {};
}

const words = (a: Article) => JSON.stringify([a.short, a.sections, a.faqs]).split(/\s+/).length;

function BlockView({ b }: { b: Block }) {
  if ("p" in b) return <p><Rich text={b.p} /></p>;
  if ("h3" in b) return <h3>{b.h3}</h3>;
  if ("ul" in b) return <ul>{b.ul.map((t) => <li key={t}><Rich text={t} /></li>)}</ul>;
  if ("ol" in b) return <ol>{b.ol.map((t) => <li key={t}><Rich text={t} /></li>)}</ol>;
  return (
    <div className="se-table" tabIndex={0} role="region" aria-label="Table">
      <table>
        <thead><tr>{b.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const seo = seoOf(a);
  const trail = [{ name: "Insights", path: "/insights/" }, { name: a.title, path: seo.path }];
  const others = articles.filter((x) => x.slug !== a.slug);
  const more = [...others.filter((x) => x.services.some((s) => a.services.includes(s))), ...others].filter((x, i, l) => l.indexOf(x) === i).slice(0, 3);

  return (
    <>
      <article className="se-art">
        <JsonLd data={[webPage(seo), breadcrumbs(trail), articleNode(a)]} />
        <header className="se-art-head">
          <Breadcrumbs trail={trail} />
          <span className="label se-kick">{a.topic}</span>
          <h1>{a.title}</h1>
          <p className="se-by">By <Link href="/about">Redon Films</Link> · <time dateTime={a.published}>{day(a.published)}</time>{a.updated && <> · Updated <time dateTime={a.updated}>{day(a.updated)}</time></>} · {Math.max(2, Math.round(words(a) / 220))} min read</p>
        </header>
        <figure className="se-art-pic"><Image src={a.image} alt={a.imageAlt} fill preload fetchPriority="high" sizes="(max-width: 1200px) 100vw, 1200px" style={{ objectFit: "cover" }} /></figure>
        <div className="se-art-grid">
          <nav className="se-toc" aria-label="In this article">
            <span className="label">In this article</span>
            <ol>{a.sections.map((s) => <li key={s.h}><a href={`#${slugOf(s.h)}`}>{s.h}</a></li>)}</ol>
          </nav>
          <div className="se-prose">
            <p className="se-short"><strong>In short</strong>{a.short}</p>
            {a.sections.map((s) => (
              <section key={s.h}>
                <h2 id={slugOf(s.h)}>{s.h}</h2>
                {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
              </section>
            ))}
            <aside className="se-help">
              <h2>How Redon Films can help</h2>
              <p>We do this work every week from our studio in Islamabad. See the services behind this guide:</p>
              <ul>{a.services.flatMap((s) => serviceBySlug(s) ?? []).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="se-a">{s.name}</Link></li>)}</ul>
            </aside>
          </div>
        </div>
      </article>
      {a.faqs && <Faqs faqs={a.faqs} title="Quick" em="questions." />}
      <section className="section se-line" aria-labelledby="seen-h">
        <div className="se-row"><h2 id="seen-h" className="h2">See it <em>in practice.</em></h2><Link href="/work" className="underline-link">All work →</Link></div>
        <ProjectCards items={projectsBySlug(a.projects)} />
      </section>
      <section className="section se-line" aria-labelledby="more-h">
        <div className="se-row"><h2 id="more-h" className="h2">Keep <em>reading.</em></h2><Link href="/insights" className="underline-link">All insights →</Link></div>
        <ArticleCards items={more} />
      </section>
      <ClosingCta />
    </>
  );
}
