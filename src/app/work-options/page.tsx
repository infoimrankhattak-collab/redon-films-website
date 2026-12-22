import type { Metadata } from "next";
import Link from "next/link";
import WorkStack from "@/components/m360/work/WorkStack";
import WorkTop from "@/components/m360/work/WorkTop";
import WorkSplit from "@/components/m360/work/WorkSplit";
import WorkSlices from "@/components/m360/work/WorkSlices";
import WorkNames from "@/components/m360/work/WorkNames";
import WorkFlow from "@/components/m360/work/WorkFlow";
import WorkCovers from "@/components/m360/work/WorkCovers";
import WorkZoom from "@/components/m360/work/WorkZoom";
import MosaicBento from "@/components/m360/work/MosaicBento";
import MosaicGrow from "@/components/m360/work/MosaicGrow";
import MosaicPixels from "@/components/m360/work/MosaicPixels";
import MosaicColumns from "@/components/m360/work/MosaicColumns";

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
          Round three, all mosaics, is first, then rounds two and one. All of them show the same four projects in &ldquo;Selected work&rdquo;. Every one links to the full project page. The current version is on the <Link href="/#work" className="underline-link">homepage</Link>.
        </p>
      </div>
      <Divider code="Option I" name="Bento mosaic" text="Edge to edge like the team mosaic, but with tiles of different sizes. A few tiles carry words instead of pictures: the section title in red, the number of projects and a link to all work. Pictures turn from black and white to colour when you point at them." />
      <MosaicBento />
      <Divider code="Option J" name="Growing mosaic" text="Four projects in a seamless 2 × 2 grid. Point at one (or tap it) and it grows to take most of the space while the other three shrink into slim strips." />
      <MosaicGrow />
      <Divider code="Option K" name="Pixel mosaic" text="Each picture is cut into small squares that flip in one by one as you scroll down. Point at a project and its squares pull apart into a loose mosaic with the name in red behind them." />
      <MosaicPixels />
      <Divider code="Option L" name="Moving mosaic" text="Three columns of project tiles drift slowly up and down in opposite directions, edge to edge. Point at the wall and it stops so you can pick one." />
      <MosaicColumns />
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Round two</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>Options E to H, then A to D, are below.</p>
      </div>
      <Divider code="Option E" name="Names in lights" text="The project names set huge, one per line. Point at a name and its picture floats up and follows the cursor while the other names fade back. On phones each name carries its own picture." />
      <WorkNames />
      <Divider code="Option F" name="Cover flow" text="A 3D carousel. The project in front faces you and the others turn away to the sides. Drag, swipe, use the arrows or click a side card to bring it forward." />
      <WorkFlow />
      <Divider code="Option G" name="On the cover" text="A nod to our print floor. Each project becomes a magazine cover with a REDON masthead, an issue number and cover lines. Point at one and it lifts off the table." />
      <WorkCovers />
      <Divider code="Option H" name="Zoom through" text="Cinematic. As you scroll, each project opens out of a small window in the middle of the one before until it fills the screen, then the next one opens inside it." />
      <WorkZoom />
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Round one</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>Options A to D are below.</p>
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
