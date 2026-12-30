import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ClosingCta from "@/components/m360/ClosingCta";
import { ArticleCards, ProjectCards } from "@/components/seo/Cards";
import Faqs from "@/components/seo/Faqs";
import JsonLd from "@/components/seo/JsonLd";
import PageHead from "@/components/seo/PageHead";
import Rich from "@/components/seo/Rich";
import { articles } from "@/content/insights";
import { serviceBySlug, services, type Service } from "@/content/services";
import { breadcrumbs, pageMeta, projectsBySlug, serviceNode, slugOf, webPage } from "@/lib/seo";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

const seoOf = (s: Service) => ({ path: `/services/${s.slug}/`, title: s.title, description: s.description, image: s.image, imageAlt: s.imageAlt });

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? pageMeta(seoOf(s)) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const seo = seoOf(s);
  const trail = [{ name: "Services", path: "/services/" }, { name: s.name, path: seo.path }];
  const node = serviceNode(s);
  const reading = articles.filter((a) => a.services.includes(s.slug)).slice(0, 3);

  return (
    <>
      <JsonLd data={[webPage({ ...seo, about: { "@id": node["@id"] } }), breadcrumbs(trail), node]} />
      <PageHead trail={trail} label={`${s.name} · Islamabad, Pakistan`} title={s.heading[0]} em={s.heading[1]}>
        <p className="se-answer">{s.answer}</p>
        <div className="se-ctas">
          <Link href="/contact" className="btn btn-red">Start a project</Link>
          {s.projects.length > 0 && <a href="#work" className="btn btn-line">See examples</a>}
        </div>
      </PageHead>

      <div className="se-wide"><Image src={s.image} alt={s.imageAlt} fill preload fetchPriority="high" sizes="100vw" style={{ objectFit: "cover" }} /></div>

      <section className="section se-two">
        <h2 className="h2">How we <em>think about it.</em></h2>
        <div className="se-text">{s.intro.map((t) => <p key={t}><Rich text={t} /></p>)}</div>
      </section>

      <section className="section se-paper" aria-labelledby="inc-h">
        <h2 id="inc-h" className="h2">{s.includesTitle[0]} <em>{s.includesTitle[1]}</em></h2>
        <ul className="se-inc">
          {s.includes.map((i) => <li key={i.name} id={slugOf(i.name)}><h3>{i.name}</h3><p>{i.text}</p></li>)}
        </ul>
      </section>

      <section className="section" aria-labelledby="how-h">
        <h2 id="how-h" className="h2">{s.howTitle[0]} <em>{s.howTitle[1]}</em></h2>
        <ol className="se-how">
          {s.how.map((h, i) => <li key={h.name}><span className="display" aria-hidden="true">{i + 1}</span><h3>{h.name}</h3><p>{h.text}</p></li>)}
        </ol>
        <div className="se-brief">
          <h3>What to tell us for a quick, accurate quote</h3>
          <ul>{s.brief.map((b) => <li key={b}>{b}</li>)}</ul>
          <Link href="/contact" className="underline-link">Build your brief →</Link>
        </div>
      </section>

      {s.projects.length > 0 && (
        <section id="work" className="section se-line" aria-labelledby="work-h">
          <div className="se-row"><h2 id="work-h" className="h2">Selected <em>work.</em></h2><Link href="/work" className="underline-link">All work →</Link></div>
          <ProjectCards items={projectsBySlug(s.projects)} />
        </section>
      )}

      <Faqs faqs={s.faqs} title="Before you" em="ask us." />

      {reading.length > 0 && (
        <section className="section se-line" aria-labelledby="read-h">
          <div className="se-row"><h2 id="read-h" className="h2">Useful <em>reading.</em></h2><Link href="/insights" className="underline-link">All insights →</Link></div>
          <ArticleCards items={reading} />
        </section>
      )}

      <nav className="section se-line se-next" aria-label="Related services">
        <h2 className="label se-kick">Often combined with</h2>
        <ul>{s.related.flatMap((r) => serviceBySlug(r) ?? []).map((r) => <li key={r.slug}><Link href={`/services/${r.slug}`} className="display">{r.name}</Link></li>)}</ul>
      </nav>
      <ClosingCta />
    </>
  );
}
