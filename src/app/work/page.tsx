import type { Metadata } from "next";
import { credits, projects } from "@/content/site";
import WorkShowcase from "@/components/m360/WorkShowcase";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, itemList, pageMeta, webPage } from "@/lib/seo";

const seo = {
  path: "/work/",
  title: "Our Work: Films, Events, Design & Print in Pakistan",
  description: "The Redon Films portfolio: documentaries, event management, corporate photography, design and print for PTA, USF, Internet Society, UNOPS, Emirates and others.",
};
export const metadata: Metadata = pageMeta(seo);

export default function WorkPage() {
  return (
    <>
      <JsonLd data={[webPage({ ...seo, type: "CollectionPage" }), breadcrumbs([{ name: "Work", path: seo.path }]), itemList("Projects by Redon Films", projects.map((p) => ({ name: p.name, path: `/work/${p.slug}/` })))]} />
      <header className="wp-head">
        <span className="label" style={{ color: "var(--red)" }}>Redon Films · Selected work</span>
        <h1 className="wp-title display">Work that<br /><span>made an impact.</span></h1>
        <p>Films, campaigns, identities, print and events, often all for the same client. Filter by discipline, or hover over a film to preview it.</p>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
        <h2 className="sr-only">Selected projects</h2>
        <WorkShowcase projects={projects} />
      </section>
      <section className="section wp-credits" aria-labelledby="wp-cr">
        <h2 id="wp-cr" className="h2">More <em>credits.</em></h2>
        <ol>
          {credits.map(([client, what, type], i) => (
            <li key={i}><span className="label">{String(i + 1).padStart(2, "0")}</span><strong>{client}</strong><span>{what}</span><span className="label">{type}</span></li>
          ))}
        </ol>
      </section>
    </>
  );
}
