import type { Metadata } from "next";
import Link from "next/link";
import Curtains from "@/components/m360/reel/Curtains";
import MaskZoom from "@/components/m360/reel/MaskZoom";
import Viewfinder from "@/components/m360/reel/Viewfinder";
import CrtTv from "@/components/m360/reel/CrtTv";
import CleanBleed from "@/components/m360/reel/CleanBleed";
import Billboard from "@/components/m360/reel/Billboard";
import Chapters from "@/components/m360/reel/Chapters";
import TilesMerge from "@/components/m360/reel/TilesMerge";
import EditSuite from "@/components/m360/reel/EditSuite";
import MosaicReel from "@/components/m360/reel/MosaicReel";
import WordsCut from "@/components/m360/reel/WordsCut";
import Trailer from "@/components/m360/reel/Trailer";
import Lens360 from "@/components/m360/reel/Lens360";
import Verticals from "@/components/m360/reel/Verticals";
import FrameRows from "@/components/m360/reel/FrameRows";
import InlineWords from "@/components/m360/reel/InlineWords";

export const metadata: Metadata = { title: "Showreel options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default function ShowreelOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Showreel options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>Pick how the reel opens.</h1>
        <p style={{ margin: 0, maxWidth: 640, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>
          Round four is first, then the earlier rounds. Each plays it silently in the background and opens it with sound on click. The video is still a placeholder until you send the real reel. The current version is on the <Link href="/#showreel" className="underline-link">homepage</Link>.
        </p>
      </div>
      <Divider code="Option 13" name="The 360 lens" text="Ties into the hero. The reel plays inside a circle wearing the same turning degree dial as the MEDIA 360 graphic. As you scroll, the lens opens until the film fills the screen." />
      <Lens360 />
      <Divider code="Option 14" name="In reels" text="Social-first. The reel as three vertical phone screens side by side, each one a real project playing on loop, the way people actually watch now. Tap one to watch that film." />
      <section style={{ paddingBottom: 120 }}><Verticals /></section>
      <Divider code="Option 15" name="The stream" text="Two rows of frames from our projects stream past in opposite directions, like the moving marquee, and speed up as you scroll. A big red Play sits in the middle of the stream." />
      <FrameRows />
      <Divider code="Option 16" name="Words with windows" text="One big sentence with small pictures from our projects set into the line itself: We film [ ] villages, stage [ ] summits… Point at a window and it opens; click to watch." />
      <InlineWords />
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Round three</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>Rounds three, two and one are below.</p>
      </div>
      <Divider code="Option 9" name="The edit suite" text="Our editing room. A programme monitor sits above a timeline of our real projects, and the red playhead runs along it, cutting the monitor to each project in turn. Click any clip to watch that project's real film." />
      <section style={{ paddingBottom: 120 }}><EditSuite /></section>
      <Divider code="Option 10" name="The reel wall" text="The same look as the team mosaic you picked. Our projects sit edge to edge in black and white. Hover a tile and that project's own film starts playing inside it, and the big red tile plays the whole reel." />
      <section style={{ paddingBottom: 120 }}><MosaicReel /></section>
      <Divider code="Option 11" name="Cut on the beat" text="The reel told as a sentence. One full-screen line per project (We film villages. We stage summits. We print the record.), and each line cuts to that project's frame as you scroll. It ends on Play." />
      <WordsCut />
      <Divider code="Option 12" name="The trailer" text="A trailer built from our work. Full-screen frames from each project drift slowly and cut every few seconds, with story-style bars along the top. Tap the sides to skip, and open any project's own film or the full reel." />
      <Trailer />
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Round two</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>Rounds two and one are below.</p>
      </div>
      <Divider code="Option 5" name="Just the film" text="No effects. The reel runs edge to edge with one small title, and a round Play button follows your cursor anywhere on it. Click to watch with sound." />
      <CleanBleed />
      <Divider code="Option 6" name="The new release" text="A streaming-style title page in Netflix colours. The reel is the backdrop, with a big title, a one-line synopsis and Play / More info buttons." />
      <Billboard />
      <Divider code="Option 7" name="Chapters" text="Calm and editorial. The reel sits in a clean frame beside a chapter list (Film, Communications, Events, Design, People). Click a chapter to watch from that moment." />
      <Chapters />
      <Divider code="Option 8" name="From the work to the reel" text="Stills from our real projects sit around a small reel. As you scroll, they slide away and the reel grows to fill the screen." />
      <TilesMerge />
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Round one</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>The first four options are below.</p>
      </div>
      <Divider code="Option 1" name="The screening" text="A private cinema. Red velvet curtains part as you scroll, and the reel lights up on the screen above rows of seats." />
      <Curtains />
      <Divider code="Option 2" name="Through the letters" text="The reel plays inside giant REEL letters. Scroll and you fly through the letters until the film fills the whole screen." />
      <MaskZoom />
      <Divider code="Option 3" name="The viewfinder" text="You watch the reel through our camera: REC blinking, timecode running, exposure readouts, and a focus box that follows your pointer." />
      <Viewfinder />
      <Divider code="Option 4" name="The old TV" text="A retro television in a dark room. As it scrolls into view it switches on, a line first and then the picture, the same switch-on as the site's intro." />
      <CrtTv />
      <div style={{ height: 120 }} />
    </>
  );
}
