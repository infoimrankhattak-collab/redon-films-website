import type { Metadata } from "next";
import Link from "next/link";
import VideoCeo from "@/components/ceo/VideoCeo";
import LetterCeo from "@/components/ceo/LetterCeo";
import FramesCeo from "@/components/ceo/FramesCeo";
import BtsCeo from "@/components/ceo/BtsCeo";

export const metadata: Metadata = { title: "CEO section options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 600, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default function CeoOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>CEO section options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>Four ways to say hello.</h1>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>
          Alternatives for the CEO message. The words are drafts. The live homepage is <Link href="/#ceo" className="underline-link">here</Link>.
        </p>
      </div>
      <Divider code="Option 1" name="Director's cut" text="A 30 to 45 second clip of you speaking to camera. It plays silently with subtitles until a visitor taps for sound. This uses your photo as a stand-in until the clip is shot." />
      <VideoCeo />
      <Divider code="Option 2" name="The letter" text="A handwritten note on paper with your photo taped on. It writes itself line by line when it scrolls into view, and your name is underlined at the end." />
      <LetterCeo />
      <Divider code="Option 3" name="Why we exist" text="Three big statements slide past as you scroll: why Redon started, what we believe and what we promise. Quick to read for people who skim." />
      <FramesCeo />
      <Divider code="Option 4" name="Behind the scenes" text="You on set beside one strong quote, with a strip of on-set moments underneath. Simple and confident. A real on-set photo of you would replace the portrait." />
      <BtsCeo />
      <div style={{ height: "30vh" }} />
    </>
  );
}
