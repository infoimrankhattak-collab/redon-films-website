import type { Metadata } from "next";
import { team } from "@/content/site";
import TeamMosaic from "@/components/m360/team/TeamMosaic";

export const metadata: Metadata = { title: "Team hover preview", robots: { index: false, follow: false } };

export default function TeamHoverPreview() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Preview</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(48px, 8vw, 120px)" }}>Only the backdrop turns red.</h1>
        <p style={{ margin: 0, maxWidth: 640, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>Hover over a person (tap on a phone). The grey wall behind them turns red while their face and clothes stay black and white. This is now the effect on the homepage. The old effect is shown below for comparison.</p>
      </div>
      <TeamMosaic team={team} cutout />
      <div className="opt-divider">
        <span className="label" style={{ color: "var(--muted)" }}>Old effect</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>Before: the whole picture turned red.</p>
      </div>
      <TeamMosaic team={team} />
    </>
  );
}
