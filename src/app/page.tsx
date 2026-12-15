import Image from "next/image";
import Link from "next/link";
import { clients, credits, projects, services, site, team } from "@/content/site";
import HeroVideo from "@/components/HeroVideo";

const Star = () => (
  <svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true" style={{ flex: "none" }}>
    <g stroke="var(--red)" strokeWidth="3" strokeLinecap="round">
      <path d="M29 3v52" /><path d="M3 29h52" /><path d="M10.6 10.6l36.8 36.8" /><path d="M47.4 10.6L10.6 47.4" />
    </g>
  </svg>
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
  const [featured, ...rest] = projects;
  const marqueeUnit = (
    <>
      <Star /><span style={{ color: "var(--bone)" }}>You dream it.</span><span className="outline">We invent it.</span>
    </>
  );

  return (
    <>
      {/* HERO */}
      <section id="top" style={{ position: "relative", height: "92vh", minHeight: 620, overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
        <HeroVideo />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,10,10,.25) 0%, rgba(10,10,10,.1) 45%, rgba(10,10,10,.9) 100%)" }} />
        <div style={{ position: "relative", width: "100%", padding: "0 var(--pad) 56px", display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 980 }}>
            <div className="label" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span aria-hidden="true" className="rec" style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--red)" }} />
              Rec · Islamabad · Independent spirit, complete production
            </div>
            <h1 className="display hero-in" style={{ margin: 0, fontWeight: 800, fontSize: "clamp(64px, 11vw, 168px)", letterSpacing: "0.005em" }}>
              We make<br />you <span style={{ color: "var(--red)" }}>feel.</span>
            </h1>
            <p className="hero-in" style={{ margin: 0, fontSize: 19, lineHeight: 1.5, color: "var(--soft)", maxWidth: 560, animationDelay: "1.85s" }}>
              An independent production studio telling stories for brands, governments and development partners. Film, culture, impact.
            </p>
          </div>
          <a href="https://www.youtube.com/channel/UCtudjJSwazw22Yg7LztXZXg" target="_blank" rel="noopener noreferrer" className="pulse"
            style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 26px 16px 16px", background: "var(--red)", color: "var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 15, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="var(--bone)" /></svg>
            </span>
            Play the reel
          </a>
        </div>
      </section>

      {/* MARQUEE */}
      <div aria-hidden="true" style={{ background: "var(--ink-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "40px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
        <div className="marquee-track" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 76, lineHeight: 1, textTransform: "uppercase" }}>
          {marqueeUnit}{marqueeUnit}{marqueeUnit}{marqueeUnit}{marqueeUnit}{marqueeUnit}
        </div>
      </div>

      {/* WORK */}
      <section id="work" className="section" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <SectionHead code="RF / 01 · Selected work" title="Stories that" italic="go somewhere." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 520px), 1fr))", gap: "40px 24px" }}>
          <Link href={`/work/${featured.slug}`} className="card" data-cursor="view" data-reveal style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="zoom" style={{ aspectRatio: "21 / 9" }}>
              <Image src={featured.image} alt={featured.imageAlt} width={1352} height={739} sizes="100vw" priority={false} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 16px", alignItems: "baseline" }}>
              <h3 style={{ margin: 0, fontSize: 30, fontWeight: 600 }}>{featured.title}</h3>
              <span className="label" style={{ fontSize: 12, color: "var(--muted)" }}>{featured.discipline}</span>
            </div>
            <p style={{ margin: 0, color: "var(--muted)", fontSize: 15 }}>{featured.client} · Serena Hotel, Islamabad, 13 to 15 October 2026 · 11 sessions, 200+ participants</p>
          </Link>
          {rest.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="card" data-cursor="view" data-reveal data-delay={(i % 2) * 0.12} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="zoom" style={{ aspectRatio: "16 / 9" }}>
                <Image src={p.image} alt={p.imageAlt} width={1280} height={720} sizes="(max-width: 1100px) 100vw, 50vw" />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "baseline" }}>
                <h3 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>{p.title}</h3>
                <span className="label" style={{ fontSize: 12, color: "var(--muted)" }}>{p.discipline}</span>
              </div>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: 15 }}>{p.client} · {p.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CREDITS */}
      <section aria-labelledby="credits-h" className="section" style={{ background: "var(--ink-2)", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 40 }}>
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
            <Link key={s.name} href="/#contact" className="svc-row">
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
      <section id="ceo" aria-labelledby="ceo-h" className="section" style={{ borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 320px", maxWidth: 420, display: "flex", flexDirection: "column", gap: 20 }}>
          <span className="label" style={{ color: "var(--red)" }}>RF / 04 · A word from the CEO</span>
          <div className="zoom" data-reveal style={{ aspectRatio: "4 / 5", position: "relative" }}>
            <Image src="/images/team/imran-k-khattak.webp" alt="Imran K. Khattak, Chief Executive Officer" fill sizes="420px" style={{ objectFit: "cover" }} />
          </div>
        </div>
        <div style={{ flex: "999 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 32 }}>
          <span aria-hidden="true" className="display" style={{ fontSize: 160, lineHeight: 0.6, color: "var(--red)" }}>&ldquo;</span>
          <h2 id="ceo-h" className="h2" data-reveal style={{ fontSize: "clamp(36px, 4.2vw, 64px)", lineHeight: 1.05 }}>Attention is a moment.<br /><em>Feeling stays.</em></h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, fontSize: 18, lineHeight: 1.7, color: "var(--soft)", maxWidth: 760 }}>
            <p style={{ margin: 0 }}>When we started Redon Films, we wanted to make work that people remember long after the screen goes dark. Over twenty years later, that is still the only measure we care about.</p>
            <p style={{ margin: 0 }}>We have filmed in villages waiting for their first connection, on stages in front of ministers, and in classrooms with young people picking up a camera for the first time. Every project teaches us the same thing: when you tell a true story with care, it moves people to act.</p>
            <p style={{ margin: 0 }}>Whether you are a development partner, a government body or a brand, we would love to hear the story you want to tell.</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
            <span className="serif" style={{ fontSize: 40 }}>Imran K. Khattak</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 16, fontWeight: 600 }}>Imran K. Khattak</span>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>Chief Executive Officer, Redon Films</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section aria-labelledby="clients-h" style={{ padding: "80px var(--pad)", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 36 }}>
        <h2 id="clients-h" className="label" style={{ margin: 0, fontWeight: 400, color: "var(--muted)" }}>Trusted by</h2>
        <p className="display" data-reveal style={{ margin: 0, fontSize: "clamp(28px, 3.4vw, 48px)", lineHeight: 1.25 }}>
          {clients.map((c, i) => (
            <span key={c}>{c}{i < clients.length - 1 && <span style={{ color: "var(--red)" }}> / </span>}</span>
          ))}
        </p>
      </section>

      {/* TEAM */}
      <section id="team" className="section" style={{ borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 48 }}>
        <SectionHead code="RF / 05 · The team" title="The people" italic="behind the lens." action={<Link href="/#contact" className="underline-link">Work with us →</Link>} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: "40px 24px" }}>
          {team.map((m, i) => (
            <div key={m.name} className="card" data-reveal data-delay={(i % 4) * 0.08} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div className="zoom" style={{ aspectRatio: "1 / 1", position: "relative" }}>
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} fill sizes="(max-width: 700px) 100vw, 25vw" style={{ objectFit: "cover" }} />
                ) : (
                  <div className="display" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, color: "#3a3a3e" }}>
                    {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                )}
              </div>
              <span style={{ fontSize: 17, fontWeight: 600 }}>{m.name}</span>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>{m.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "140px var(--pad) 100px", background: "var(--red)", color: "var(--ink)", display: "flex", flexDirection: "column", gap: 40 }}>
        <span className="label">RF / 06 · Have a story?</span>
        <h2 className="h2" data-reveal style={{ fontSize: "clamp(60px, 10vw, 152px)", lineHeight: 0.95 }}>Let&apos;s make<br /><em>it happen.</em></h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <a href={`mailto:${site.email}?subject=Project%20brief`} style={{ padding: "18px 30px", background: "var(--ink)", color: "var(--bone)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>Prepare my brief</a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ padding: "18px 30px", border: "1.5px solid var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>WhatsApp us</a>
          <a href={`mailto:${site.email}`} style={{ padding: "18px 30px", border: "1.5px solid var(--ink)", borderRadius: 999, fontWeight: 600, fontSize: 16 }}>{site.email}</a>
        </div>
      </section>
    </>
  );
}
