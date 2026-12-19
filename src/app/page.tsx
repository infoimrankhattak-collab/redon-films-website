import Image from "next/image";
import Link from "next/link";
import { clientLogos, clients, credits, stats, statsReady, projects, site, team, verticals } from "@/content/site";
import Hero360 from "@/components/m360/Hero360";
import Manifesto from "@/components/m360/Manifesto";
import Capabilities from "@/components/m360/Capabilities";
import PressFeature from "@/components/m360/PressFeature";
import Process360 from "@/components/m360/Process360";
import WorkIndex from "@/components/WorkIndex";
import NeuralNet from "@/components/NeuralNet";
import TeamShowcase from "@/components/TeamShowcase";
import CeoMessage from "@/components/CeoMessage";
import Stats from "@/components/Stats";

// The red dot from the Redon logo, used as the marquee separator.
const Star = () => (
  <span aria-hidden="true" style={{ flex: "none", width: 30, height: 30, borderRadius: "50%", background: "var(--red)", margin: "0 6px" }} />
);

function SectionHead({ code, title, italic, action }: { code: string; title: string; italic: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <span className="label" style={{ color: "var(--red)" }}>{code}</span>
        <h2 className="h2" data-reveal>{title}<br /><em>{italic}</em></h2>
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const marqueeUnit = (
    <>
      {verticals.map((v, i) => (
        <span key={v.key} style={{ display: "contents" }}>
          <Star /><span className={i % 2 ? "outline" : undefined} style={i % 2 ? undefined : { color: "var(--bone)" }}>{v.short}</span>
        </span>
      ))}
    </>
  );

  return (
    <>
      {/* HERO */}
      <Hero360 />

      {/* <div aria-hidden="true" style={{ background: "var(--ink-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "40px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
        <div className="marquee-track" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 76, lineHeight: 1, textTransform: "uppercase" }}>
          {marqueeUnit}{marqueeUnit}{marqueeUnit}{marqueeUnit}
        </div>
      </div>: the seven verticals */}
      MARQUEE

      {/* BRAND STATEMENT + 360 WHEEL */}
      <Manifesto />

      {/* NUMBERS: appears once every figure in site.ts is filled in */}
      {statsReady && <Stats {...stats} />}

      {/* SEVEN VERTICALS */}
      <Capabilities />

      {/* IN-HOUSE PRINT */}
      <PressFeature />

      {/* IDEAS TO IMPACT */}
      <Process360 />

      {/* WORK */}
      <section id="work" className="section" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <SectionHead code="RF / 05 · Selected work" title="Ideas that" italic="made an impact." action={<span className="label" style={{ color: "var(--muted)" }}>Hover to preview · Click to watch</span>} />
        <WorkIndex projects={projects} />
      </section>

      {/* CREDITS */}
      <section aria-labelledby="credits-h" className="section" style={{ position: "relative", isolation: "isolate", background: "var(--ink-2)", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ position: "absolute", inset: 0, zIndex: -1 }}><NeuralNet /></div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
          <h2 id="credits-h" className="h2" data-reveal>Recent <em>credits.</em></h2>
          <span className="label" style={{ color: "var(--muted)" }}>{credits.length} projects · Film · Events · Design · Print</span>
        </div>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--line)" }}>
          {credits.map(([client, what, type], i) => (
            <li key={i} style={{ display: "grid", gridTemplateColumns: "40px minmax(0,1.1fr) minmax(0,1fr) 60px", gap: "8px 24px", alignItems: "center", padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
              <span style={{ fontSize: 11, color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</span>
              <span className="display" style={{ fontSize: 24, lineHeight: 1.1 }}>{client}</span>
              <span style={{ fontSize: 15, color: "var(--soft)" }}>{what}</span>
              <span className="label" style={{ fontSize: 10, color: "var(--red)", textAlign: "right" }}>{type}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* CEO */}
      <CeoMessage />

      {/* CLIENTS */}
      <section aria-labelledby="clients-h" className="logos">
        <h2 id="clients-h" className="label logos-h">RF / 07 · Trusted by government, UN agencies, development partners &amp; corporates</h2>
        <ul className="logos-row">
          {clientLogos.map((l, i) => (
            <li key={l.name} className={`logo${l.tonal ? " is-tonal" : ""}`} data-reveal data-delay={i * 0.06}>
              <Image src={l.src} alt={l.name} width={l.w} height={l.h} sizes="180px" />
            </li>
          ))}
        </ul>
        <p className="logos-more">
          {clients.filter((c) => !["USAID", "UNOPS", "Internet Society", "PTA", "U.S. Embassy", "Emirates"].includes(c)).map((c, i, arr) => (
            <span key={c}>{c}{i < arr.length - 1 && <span style={{ color: "var(--red)" }}> / </span>}</span>
          ))}
        </p>
      </section>

      {/* TEAM */}
      <section id="team" className="section" style={{ borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 48 }}>
        <SectionHead code="RF / 08 · The team" title="The people" italic="behind every medium." action={<Link href="/contact" className="underline-link">Work with us →</Link>} />
        <TeamShowcase team={team} />
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "140px var(--pad) 100px", background: "var(--red)", color: "var(--ink)", display: "flex", flexDirection: "column", gap: 40 }}>
        <span className="label">RF / 09 · One brief</span>
        <h2 className="h2" data-reveal style={{ fontSize: "clamp(52px, 8vw, 132px)", lineHeight: 0.95 }}>One partner.<br /><em>Every media solution.</em></h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <Link href="/contact" style={{ padding: "18px 30px", background: "var(--ink)", color: "var(--bone)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>Prepare my brief</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ padding: "18px 30px", border: "1.5px solid var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>WhatsApp us</a>
          <a href={`mailto:${site.email}`} style={{ padding: "18px 30px", border: "1.5px solid var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>{site.email}</a>
        </div>
      </section>
    </>
  );
}
