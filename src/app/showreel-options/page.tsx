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
          Round two, newest first. Each plays it silently in the background and opens it with sound on click. The video is still a placeholder until you send the real reel. The current version is on the <Link href="/#showreel" className="underline-link">homepage</Link>.
        </p>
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
