import type { Metadata } from "next";
import Link from "next/link";
import { team } from "@/content/site";
import TeamCredits from "@/components/m360/team/TeamCredits";
import TeamRow from "@/components/m360/team/TeamRow";
import TeamMosaic from "@/components/m360/team/TeamMosaic";
import TeamSpotlight from "@/components/m360/team/TeamSpotlight";
import TeamFilmStrip from "@/components/m360/team/TeamFilmStrip";
import TeamAccordion from "@/components/m360/team/TeamAccordion";
import TeamOrbit from "@/components/m360/team/TeamOrbit";
import TeamSlates from "@/components/m360/team/TeamSlates";

export const metadata: Metadata = { title: "Team options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 600, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default function TeamOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Team section options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>Pick how we meet the crew.</h1>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>
          Round two: four new ways to show the team. Every person gets the same size in each. The current version is on the <Link href="/#team" className="underline-link">homepage</Link>.
        </p>
      </div>
      <Divider code="Option E" name="The contact sheet" text="The crew as frames on two rolls of film drifting past. Hover and the roll stops, the frame zooms in and gets circled in red grease pencil, the way editors mark the good take." />
      <section style={{ paddingBottom: 120 }}><TeamFilmStrip team={team} /></section>
      <Divider code="Option F" name="The slices" text="Twelve slim portrait slices side by side, edge to edge. Point at one and it opens wide with the name, role and bio. On a phone the slices stack and open downwards." />
      <section style={{ paddingBottom: 120 }}><TeamAccordion team={team} /></section>
      <Divider code="Option G" name="The 360 orbit" text="Media 360 made literal. The whole crew slowly circles one centre. Point at anyone and they take the middle of the ring." />
      <section style={{ paddingBottom: 120 }}><TeamOrbit team={team} /></section>
      <Divider code="Option H" name="The slates" text="Every person is a clapperboard with their scene number. Hover or tap and the slate snaps shut and flips to a red card with their role and bio." />
      <section className="section" style={{ paddingTop: 0 }}><TeamSlates team={team} /></section>
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Earlier round</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>The first four options (credits, streaming row, mosaic, spotlight) are still below if you want to compare.</p>
      </div>
      <Divider code="Option A" name="End credits" text="Names roll like the credits at the end of a film, role on the left, name on the right. Hover a name and their portrait floats beside the cursor." />
      <section className="section" style={{ paddingTop: 0 }}><TeamCredits team={team} /></section>
      <Divider code="Option B" name="The streaming row" text="A sideways row of poster cards, like a streaming app. Hover a card and it lifts, turns red and shows the bio. Arrows or swipe to browse." />
      <section className="section" style={{ paddingTop: 0 }}><TeamRow team={team} /></section>
      <Divider code="Option C" name="The mosaic" text="All twelve portraits as one tight black-and-white wall with no gaps. Hover a tile and it turns Redon red with the name sliding in." />
      <section style={{ paddingBottom: 120 }}><TeamMosaic team={team} /></section>
      <Divider code="Option D" name="The spotlight" text="One big portrait at a time. Point at a name in the list and the portrait, role and bio change to that person." />
      <section className="section" style={{ paddingTop: 0 }}><TeamSpotlight team={team} /></section>
    </>
  );
}
