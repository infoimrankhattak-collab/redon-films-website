import type { Metadata } from "next";
import Link from "next/link";
import Curtains from "@/components/m360/reel/Curtains";
import MaskZoom from "@/components/m360/reel/MaskZoom";
import Viewfinder from "@/components/m360/reel/Viewfinder";
import CrtTv from "@/components/m360/reel/CrtTv";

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
          Four ways to present the showreel. Each plays it silently in the background and opens it with sound on click. The video is still a placeholder until you send the real reel. The current version is on the <Link href="/#showreel" className="underline-link">homepage</Link>.
        </p>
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
