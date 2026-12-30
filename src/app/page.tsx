import type { Metadata } from "next";
import Link from "next/link";
import { team } from "@/content/site";
import Hero360 from "@/components/m360/Hero360";
import Manifesto from "@/components/m360/Manifesto";
import Capabilities from "@/components/m360/Capabilities";
import KineticMarquee from "@/components/m360/KineticMarquee";
import MosaicBento from "@/components/m360/work/MosaicBento";
import FrameRows from "@/components/m360/reel/FrameRows";
import ClientWall from "@/components/m360/ClientWall";
import ClosingCta from "@/components/m360/ClosingCta";
import TeamMosaic from "@/components/m360/team/TeamMosaic";
import Faqs from "@/components/seo/Faqs";
import JsonLd from "@/components/seo/JsonLd";
import { homeFaqs } from "@/content/seo";
import { HOME_TITLE, SITE_DESCRIPTION, pageMeta, showreelVideo, webPage } from "@/lib/seo";

const seo = { path: "/", title: HOME_TITLE, description: SITE_DESCRIPTION };
export const metadata: Metadata = pageMeta({ ...seo, absoluteTitle: true });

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
      <JsonLd data={[webPage(seo), ...showreelVideo()]} />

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
      <ClientWall />

      {/* TEAM */}
      <section id="team" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="section" style={{ paddingBottom: 48 }}>
          <SectionHead code="RF / 05 · The team" title="Individuals from every background." italic="One team behind every story." action={<Link href="/contact" className="underline-link">Work with us →</Link>} />
        </div>
        <TeamMosaic team={team} cutout />
      </section>

      {/* QUESTIONS: texts in src/content/seo.ts */}
      <Faqs faqs={homeFaqs} title="Questions" em="people ask us." />

      {/* CONTACT */}
      <ClosingCta />
    </>
  );
}
