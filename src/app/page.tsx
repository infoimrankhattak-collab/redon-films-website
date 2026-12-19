import Image from "next/image";
import Link from "next/link";
import { clientLogos, clients, stats, statsReady, projects, site, team, verticals } from "@/content/site";
import Hero360 from "@/components/m360/Hero360";
import Manifesto from "@/components/m360/Manifesto";
import Capabilities from "@/components/m360/Capabilities";
import PressFeature from "@/components/m360/PressFeature";
import Process360 from "@/components/m360/Process360";
import KineticMarquee from "@/components/m360/KineticMarquee";
import OneBrief from "@/components/m360/OneBrief";
import WorkShowcase from "@/components/m360/WorkShowcase";
import FilmMoment from "@/components/m360/FilmMoment";
import ClosingCta from "@/components/m360/ClosingCta";
import TeamGrid from "@/components/m360/TeamGrid";
import CeoNote from "@/components/m360/CeoNote";
import Stats from "@/components/Stats";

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
  return (
    <>
      {/* HERO */}
      <Hero360 />

      {/* MARQUEE: reacts to scroll speed */}
      <KineticMarquee />

      {/* BRAND STATEMENT + 360 WHEEL */}
      <Manifesto />

      {/* FILM MOMENT: a real film, opening out to full screen */}
      <FilmMoment image="/images/work/jhuggiwala.jpg" alt="Technicians at work in The Jhuggiwala Story" youtubeId="s89JDyuNDbs" title="The Jhuggiwala Story" />

      {/* NUMBERS: appears once every figure in site.ts is filled in */}
      {statsReady && <Stats {...stats} />}

      {/* SEVEN VERTICALS */}
      <Capabilities />

      {/* IN-HOUSE PRINT */}
      <PressFeature />

      {/* ONE BRIEF, SEVEN OUTPUTS */}
      <OneBrief />

      {/* IDEAS TO IMPACT */}
      <Process360 />

      {/* WORK */}
      <section id="work" className="section" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <SectionHead code="RF / 05 · Selected work" title="Ideas that" italic="made an impact." action={<Link href="/work" className="underline-link">All work →</Link>} />
        <WorkShowcase projects={projects} />
      </section>


      {/* CEO */}
      <CeoNote />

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
        <TeamGrid team={team} />
      </section>

      {/* CONTACT */}
      <ClosingCta />
    </>
  );
}
