import type { Metadata } from "next";
import CapColumns from "@/components/m360/caps/CapColumns";
import CapTabs from "@/components/m360/caps/CapTabs";
import CapBento from "@/components/m360/caps/CapBento";
import CapScroll from "@/components/m360/caps/CapScroll";
import CapType from "@/components/m360/caps/CapType";
import CapMarquee from "@/components/m360/caps/CapMarquee";
import CapFolders from "@/components/m360/caps/CapFolders";
import CapContact from "@/components/m360/caps/CapContact";

export const metadata: Metadata = { title: "What we do options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 640, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

const Head = () => (
  <div className="co-head">
    <span className="label" style={{ color: "var(--red)" }}>RF / 02 · What we do</span>
    <h2 className="h2">Seven disciplines.<br /><em>Each a full service.</em></h2>
  </div>
);

export default function CapabilitiesOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>What we do · Options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>New ways to show the seven.</h1>
        <p style={{ margin: 0, maxWidth: 660, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>Same seven disciplines, same services and pictures, all in light mode like the homepage. The current version stays on the homepage until you pick.</p>
      </div>
      <Divider code="Option 5" name="Big type" text="The seven names, huge, one per line. Hover a name and it turns red, its picture floats beside the cursor and its services slide out underneath. On a phone, tap a name." />
      <section className="co"><Head /><CapType /></section>
      <Divider code="Option 6" name="Every service, moving" text="Seven rows, each a running line of that discipline's services, alternating direction, with the name held still on the left. Hover a row to stop it. Every service is on screen at once." />
      <section className="co"><Head /><CapMarquee /></section>
      <Divider code="Option 7" name="Filing cabinet" text="Seven folders stacked with their tabs showing. Click or hover a tab and that folder slides up and opens, with a photo clipped inside." />
      <section className="co"><Head /><CapFolders /></section>
      <Divider code="Option 8" name="Contact sheet" text="Seven frames on a strip of film, like a photographer's proof sheet. Hover or tap a frame and a red grease-pencil circle marks it; its notes appear below." />
      <section className="co"><Head /><CapContact /></section>
      <div className="opt-divider"><span className="label" style={{ color: "var(--muted)" }}>Round one</span><p style={{ margin: 0, color: "var(--soft)" }}>The first four options, kept for comparison.</p></div>
      <Divider code="Option 1" name="Seven panels" text="All seven sit side by side as tall picture panels. Hover one and it opens wide with its services; the rest fold into slim strips." />
      <section className="co"><Head /><CapColumns /></section>
      <Divider code="Option 2" name="Channel guide" text="Seven tabs across the top that flick through on their own every few seconds, like TV channels. Hover or click a tab to stay on it. One big picture with the full service list beside it." />
      <section className="co"><Head /><CapTabs /></section>
      <Divider code="Option 3" name="All at once" text="A bento of seven cards with every service listed, so a visitor sees the whole offer without clicking anything. Three cards carry pictures." />
      <section className="co"><Head /><CapBento /></section>
      <Divider code="Option 4" name="Scroll story" text="The picture and a giant letter stay pinned on the left and change as each discipline scrolls past on the right." />
      <section className="co"><Head /><CapScroll /></section>
    </>
  );
}
