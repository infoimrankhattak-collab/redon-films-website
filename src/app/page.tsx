import Image from "next/image";
import Link from "next/link";
import { clientLogos, clients, credits, stats, statsReady, projects, services, site, team } from "@/content/site";
import StripHero from "@/components/heroes/StripHero";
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
      <Star /><span style={{ color: "var(--bone)" }}>Film</span><span className="outline">that stays with you.</span>
      <Star /><span style={{ color: "var(--bone)" }}>Design</span><span className="outline">that speaks first.</span>
      <Star /><span style={{ color: "var(--bone)" }}>Events</span><span className="outline">people remember.</span>
    </>
  );

  return (
    <>
      {/* HERO */}
      <StripHero home reelUrl="https://www.youtube.com/channel/UCtudjJSwazw22Yg7LztXZXg" />

      {/* NUMBERS: appears once every figure in site.ts is filled in */}
      {statsReady && <Stats {...stats} />}

      {/* MARQUEE */}
      <div aria-hidden="true" style={{ background: "var(--ink-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "40px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
        <div className="marquee-track" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 76, lineHeight: 1, textTransform: "uppercase" }}>
          {marqueeUnit}{marqueeUnit}{marqueeUnit}{marqueeUnit}
        </div>
      </div>

      {/* WORK */}
      <section id="work" className="section" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <SectionHead code="RF / 01 · Selected work" title="Stories that" italic="go somewhere." action={<span className="label" style={{ color: "var(--muted)" }}>Hover to preview · Click to watch</span>} />
        <WorkIndex projects={projects} />
      </section>

      {/* CREDITS */}
      <section aria-labelledby="credits-h" className="section" style={{ position: "relative", isolation: "isolate", background: "var(--ink-2)", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ position: "absolute", inset: 0, zIndex: -1 }}><NeuralNet /></div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
          <h2 id="credits-h" className="h2" data-reveal>Recent <em>credits.</em></h2>
          <span className="label" style={{ color: "var(--muted)" }}>{credits.length} productions · Films · Events · Design</span>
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

      {/* SERVICES */}
      <section id="services" className="section" style={{ background: "var(--bone)", color: "var(--ink)", display: "flex", flexDirection: "column", gap: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span className="label">RF / 02 · What we do</span>
          <h2 className="h2" data-reveal>One vision.<br /><em>Every dimension.</em></h2>
        </div>
        <div style={{ borderTop: "1px solid var(--ink)" }}>
          {services.map((s, i) => (
            <Link key={s.name} href="/contact" className="svc-row">
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <span className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>{s.name}</span>
              <span style={{ fontSize: 16, lineHeight: 1.5, color: "#4a4740", maxWidth: 440 }}>{s.text}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="section" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <div className="zoom" style={{ flex: "1 1 440px", aspectRatio: "4 / 5", maxHeight: 640, position: "relative" }}>
          <Image src="/images/studio.jpg" alt="A Redon Films workshop session" fill sizes="(max-width: 1000px) 100vw, 50vw" style={{ objectFit: "cover", scale: 1.18 }} data-parallax />
        </div>
        <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: 28 }}>
          <span className="label" style={{ color: "var(--red)" }}>RF / 03 · The studio</span>
          <h2 className="h2" data-reveal style={{ fontSize: "clamp(44px, 5vw, 76px)" }}>Big picture thinkers.<br /><em>Detail obsessed makers.</em></h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "var(--soft)" }}>
            For over 20 years, Redon Films has taken stories from &ldquo;what if&rdquo; to &ldquo;there it is&rdquo;, from field shoots in remote villages to national launch events. Filmmakers, designers and producers handle the idea, the shoot, the edit, the design and the stage as one team. Women, young creatives and persons with disabilities are part of our perspective, our crews and our stories.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
            {[["20+", "Years in production"], ["5", "Disciplines under one roof"], ["360°", "Complete production"]].map(([n, l]) => (
              <div key={l} style={{ display: "flex", flexDirection: "column", gap: 4, paddingTop: 20 }}>
                <span className="display" style={{ fontSize: 56 }}>{n}</span>
                <span style={{ fontSize: 14, color: "var(--muted)" }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO */}
      <CeoMessage />

      {/* CLIENTS */}
      <section aria-labelledby="clients-h" className="logos">
        <h2 id="clients-h" className="label logos-h">Good company. Great collaborations.</h2>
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
        <SectionHead code="RF / 05 · The team" title="The people" italic="behind the lens." action={<Link href="/contact" className="underline-link">Work with us →</Link>} />
        <TeamShowcase team={team} />
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "140px var(--pad) 100px", background: "var(--red)", color: "var(--ink)", display: "flex", flexDirection: "column", gap: 40 }}>
        <span className="label">RF / 06 · Have a story?</span>
        <h2 className="h2" data-reveal style={{ fontSize: "clamp(60px, 10vw, 152px)", lineHeight: 0.95 }}>Let&apos;s make<br /><em>it happen.</em></h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <Link href="/contact" style={{ padding: "18px 30px", background: "var(--ink)", color: "var(--bone)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>Prepare my brief</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ padding: "18px 30px", border: "1.5px solid var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>WhatsApp us</a>
          <a href={`mailto:${site.email}`} style={{ padding: "18px 30px", border: "1.5px solid var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>{site.email}</a>
        </div>
      </section>
    </>
  );
}
