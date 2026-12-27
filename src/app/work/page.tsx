import type { Metadata } from "next";
import { credits, projects } from "@/content/site";
import WorkShowcase from "@/components/m360/WorkShowcase";

export const metadata: Metadata = {
  title: "Work",
  description: "Films, campaigns, identities, print and events by Redon Films for government, UN agencies, development partners and corporates.",
};

export default function WorkPage() {
  return (
    <>
      <header className="wp-head">
        <span className="label" style={{ color: "var(--red)" }}>Redon Films · Selected work</span>
        <h1 className="wp-title display">Work that<br /><span>made an impact.</span></h1>
        <p>Films, campaigns, identities, print and events, often all for the same client. Filter by discipline, or hover over a film to preview it.</p>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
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
