import type { Metadata } from "next";
import Link from "next/link";
import IrisHero from "@/components/heroes/IrisHero";
import StripHero from "@/components/heroes/StripHero";
import FeelHero from "@/components/heroes/FeelHero";
import SlateHero from "@/components/heroes/SlateHero";
import LetterboxHero from "@/components/heroes/LetterboxHero";
import ContactSheetHero from "@/components/heroes/ContactSheetHero";

export const metadata: Metadata = { title: "Hero options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 560, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default function HeroOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Hero options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>Pick a first impression.</h1>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>
          Six alternatives to the current homepage hero. Scroll through each one. The live homepage is <Link href="/" className="underline-link">here</Link>.
        </p>
      </div>
      <Divider code="Option A" name="The iris" text="A camera aperture opens on our footage as you scroll, from ƒ/22 to ƒ/1.4, pushing the headline apart." />
      <IrisHero />
      <Divider code="Option B" name="The film strip" text="Our projects run past a red playhead like film through a gate. Scroll speed bends the strip." />
      <StripHero />
      <Divider code="Option C" name="We make you…" text="The last word keeps changing (feel, cry, laugh, think, care, act) with matching footage, and a spotlight follows your cursor." />
      <FeelHero />
      <Divider code="Option D" name="The slate" text="A clapperboard snaps shut with a flash when the page opens. Each click is a new take, and the footage behind it cuts to the next shot." />
      <SlateHero />
      <Divider code="Option E" name="The letterbox" text="It opens in widescreen cinema bars with subtitles. As you scroll, the frame opens from 2.39:1 to full screen and the subtitles tell the story." />
      <LetterboxHero />
      <Divider code="Option F" name="The contact sheet" text="A sheet of frames from our projects with a red grease-pencil circle around one. Scroll and you dive into that frame until it fills the screen." />
      <ContactSheetHero />
      <div style={{ height: "40vh" }} />
    </>
  );
}
