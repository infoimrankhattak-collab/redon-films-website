import type { Metadata } from "next";
import Stats from "@/components/Stats";
import { stats } from "@/content/site";

export const metadata: Metadata = { title: "Numbers section preview", robots: { index: false, follow: false } };

export default function StatsPreview() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Preview · not on the homepage yet</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(48px, 7vw, 110px)" }}>The numbers section.</h1>
        <p style={{ margin: 0, maxWidth: 640, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>
          Dashes are waiting for Redon&apos;s real figures. Once they&apos;re in, this goes right under the hero.
        </p>
      </div>
      <Stats {...stats} />
    </>
  );
}
