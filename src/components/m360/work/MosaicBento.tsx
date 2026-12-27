import Image from "next/image";
import Link from "next/link";
import { projects, moreCredits as credits, type Project, type Credit } from "@/content/site";

// The bento mosaic: edge to edge like the team mosaic, tiles of different sizes.
// Projects with photos open their pages; other recent credits are designed text tiles.
const bySlug = (s: string) => projects.find((p) => p.slug === s)!;

function Pic({ p, cls }: { p: Project; cls: string }) {
  return (
    <Link href={`/work/${p.slug}`} className={`mb-t mb-pic ${cls}`} data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
      <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 100vw, 34vw" style={{ objectFit: "cover" }} />
      <span className="mb-cap">
        <span className="label">{p.category} · {p.client}</span>
        <span className="mb-name display">{p.name}</span>
      </span>
    </Link>
  );
}

function Txt({ c, n, wide }: { c: Credit; n: number; wide?: boolean }) {
  return (
    <div className={`mb-t mb-txt is-${c.category.toLowerCase()}${wide ? " mb-2x1" : ""}`}>
      <span className="mb-txt-top label"><span>{c.category}</span><span>{String(n).padStart(2, "0")}</span></span>
      <span className="mb-txt-name display">{c.title}</span>
      <span className="mb-txt-client">{c.client}</span>
    </div>
  );
}

export default function MosaicBento() {
  // With an odd number of text tiles the last one goes double width, so the mosaic stays a full rectangle.
  const t = credits.filter((c) => c.tile !== false).map((c, i, all) => (
    <Txt key={c.title} c={c} n={i + projects.length + 1} wide={all.length % 2 === 1 && i === all.length - 1} />
  ));
  return (
    <section className="mb" aria-label="Selected work">
      <Pic p={bySlug("apt-symposium-2026")} cls="mb-2x2" />
      <div className="mb-t mb-word mb-red mb-2x1"><span className="display">Films. Events. Print.</span><span className="label">What we have made, 2016 – 2026</span></div>
      <Pic p={bySlug("pakistan-policy-film")} cls="mb-2x2" />
      <Pic p={bySlug("connecting-pakistan")} cls="mb-2x2" />
      {t[2]}
      <Link href="/#v-training" className="mb-t mb-pic mb-2x1" aria-label="Training and workshops">
        <Image src="/images/studio.jpg" alt="A Redon Films workshop session" fill sizes="(max-width: 900px) 100vw, 34vw" style={{ objectFit: "cover" }} />
        <span className="mb-cap"><span className="label">Training</span><span className="mb-name display">Workshops</span></span>
      </Link>
      <Pic p={bySlug("ccc-training-workshop")} cls="mb-2x2" />
      <Pic p={bySlug("unops-pakistan-floods")} cls="mb-2x2" />
      <Pic p={bySlug("bat-for-a-chance")} cls="mb-2x2" />
      <Pic p={bySlug("ix-technical-workshop")} cls="mb-2x2" />
      <Pic p={bySlug("haidri-beverages")} cls="mb-2x2" />
      <Pic p={bySlug("universal-acceptance-day-2025")} cls="mb-2x2" />
      <div className="mb-t mb-word mb-2x1"><span className="mb-big display">{projects.length + credits.length}</span><span className="label">Recent credits in film, events and print</span></div>
      {t[0]}{t[1]}
      <Pic p={bySlug("pta-annual-report")} cls="mb-2x2" />
      <Pic p={bySlug("lasoona-brave")} cls="mb-2x2" />
      <Pic p={bySlug("pakistan-peering-roadshow")} cls="mb-2x2" />
      <Pic p={bySlug("ccc-policy-dialogue")} cls="mb-2x2" />
      <Pic p={bySlug("unops-female-police")} cls="mb-2x2" />
      <Pic p={bySlug("emirates")} cls="mb-2x2" />
      <Pic p={bySlug("werise")} cls="mb-2x2" />
      <Pic p={bySlug("disability-policy-exchange")} cls="mb-2x2" />
      <Pic p={bySlug("ccc-sargodha-workshop")} cls="mb-2x2" />
      <Link href="/work" className="mb-t mb-word mb-all mb-2x1"><span className="display">All work →</span></Link>
    </section>
  );
}
