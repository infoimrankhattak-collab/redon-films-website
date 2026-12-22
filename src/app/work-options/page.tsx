import type { Metadata } from "next";
import Link from "next/link";
import WorkStack from "@/components/m360/work/WorkStack";
import WorkTop from "@/components/m360/work/WorkTop";
import WorkSplit from "@/components/m360/work/WorkSplit";
import WorkSlices from "@/components/m360/work/WorkSlices";

export const metadata: Metadata = { title: "Project display options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default function WorkOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Project display options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>Pick how the work is shown.</h1>
        <p style={{ margin: 0, maxWidth: 640, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>
          Four ways to show the same four projects in &ldquo;Selected work&rdquo;. Every one links to the full project page. The current version is on the <Link href="/#work" className="underline-link">homepage</Link>.
        </p>
      </div>
      <Divider code="Option A" name="The stack" text="Each project fills the screen as a big card. As you scroll, the next card slides up over it and the one underneath sinks back, like a pile of prints." />
      <WorkStack />
      <Divider code="Option B" name="Top 4" text="The Netflix move. A row of tall posters with huge outlined rank numbers behind them. Point at a poster and it widens to show the story, the client and what we did." />
      <WorkTop />
      <Divider code="Option C" name="Split screen" text="Calm and editorial. The pictures scroll on the right while the left side holds still and swaps the title, client and story to match the picture in view." />
      <WorkSplit />
      <Divider code="Option D" name="Slices" text="Four tall slices side by side, each a sliver of the project with its name running up the side. Point at one and it opens wide while the others narrow. On phones they stack and open as you tap." />
      <section style={{ padding: "0 var(--pad) 140px" }}><WorkSlices /></section>
    </>
  );
}
