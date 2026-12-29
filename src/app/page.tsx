import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { clientLogos, clients, team } from "@/content/site";
import Hero360 from "@/components/m360/Hero360";
import Manifesto from "@/components/m360/Manifesto";
import Capabilities from "@/components/m360/Capabilities";
import KineticMarquee from "@/components/m360/KineticMarquee";
import MosaicBento from "@/components/m360/work/MosaicBento";
import FrameRows from "@/components/m360/reel/FrameRows";
import ClosingCta from "@/components/m360/ClosingCta";
import TeamMosaic from "@/components/m360/team/TeamMosaic";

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

      {/* SHOWREEL: opens out to full screen as you scroll */}
      <FrameRows id="showreel" />

      {/* NUMBERS: hidden until the real figures are in site.ts. */}

      {/* SEVEN VERTICALS */}
      <Capabilities />

      {/* IN-HOUSE PRINT */}



      {/* WORK */}
      <section id="work" className="section" style={{ display: "flex", flexDirection: "column", gap: 48, paddingBottom: 48 }}>
        <SectionHead code="RF / 03 · Selected work" title="Ideas that" italic="made an impact." action={<Link href="/work" className="underline-link">All work →</Link>} />
      </section>
      <MosaicBento />



      {/* CLIENTS */}
      <section aria-labelledby="clients-h" className="logos">
        <h2 id="clients-h" className="label logos-h">RF / 04 · Trusted by government, UN agencies, development partners &amp; corporates</h2>
        <div className="logos-marquee">
          <ul className="logos-track">
            {[0, 1, 2, 3, 4, 5].flatMap((set) => clientLogos.map((l) => (
              <li key={`${set}-${l.name}`} className={`logo${l.dark ? " is-dark" : ""}`} style={{ "--lh": `${l.height}px` } as CSSProperties} aria-hidden={set > 0 || undefined}>
                <Image src={l.src} alt={set > 0 ? "" : l.name} width={l.w} height={l.h} sizes="280px" />
              </li>
            )))}
          </ul>
        </div>
        <p className="logos-more">
          {clients.filter((c) => !["USAID", "UNOPS", "Internet Society", "PTA", "U.S. Embassy", "Emirates", "Universal Service Fund"].includes(c)).map((c, i, arr) => (
            <span key={c}>{c}{i < arr.length - 1 && <span style={{ color: "var(--red)" }}> / </span>}</span>
          ))}
        </p>
      </section>

      {/* TEAM */}
      <section id="team" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="section" style={{ paddingBottom: 48 }}>
          <SectionHead code="RF / 05 · The team" title="Individuals from every background." italic="One team behind every story." action={<Link href="/contact" className="underline-link">Work with us →</Link>} />
        </div>
        <TeamMosaic team={team} cutout />
      </section>

      {/* CONTACT */}
      <ClosingCta />
    </>
  );
}
