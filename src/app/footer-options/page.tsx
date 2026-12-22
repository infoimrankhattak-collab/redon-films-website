import type { Metadata } from "next";
import FooterWordmark from "@/components/footers/FooterWordmark";
import FooterCredits from "@/components/footers/FooterCredits";
import FooterViewfinder from "@/components/footers/FooterViewfinder";
import FooterStrip from "@/components/footers/FooterStrip";

export const metadata: Metadata = { title: "Footer options", robots: { index: false, follow: false } };

const Divider = ({ code, name, text }: { code: string; name: string; text: string }) => (
  <div className="opt-divider">
    <span className="label" style={{ color: "var(--red)" }}>{code}</span>
    <h2 className="display" style={{ margin: 0, fontSize: "clamp(40px, 6vw, 88px)" }}>{name}</h2>
    <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default function FooterOptions() {
  return (
    <>
      <div className="opt-divider" style={{ paddingTop: 160 }}>
        <span className="label" style={{ color: "var(--red)" }}>Footer options</span>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(56px, 9vw, 140px)" }}>Pick how the site ends.</h1>
        <p style={{ margin: 0, maxWidth: 640, color: "var(--soft)", fontSize: 18, lineHeight: 1.5 }}>Four footers, same black and the same content. The media feel comes from the layout itself, with nothing drawn behind the text. The current footer is at the very bottom of this page.</p>
      </div>
      <Divider code="Option 1" name="Title card" text="The name as the picture. A giant REDON wordmark runs edge to edge along the bottom, cut off by the page like a title card, with the links sitting calmly above it." />
      <FooterWordmark />
      <Divider code="Option 2" name="End credits" text="Like the credits after a film. Everything centred in one column, roles on one side of the gutter and names on the other, ending on the logo." />
      <FooterCredits />
      <Divider code="Option 3" name="Viewfinder" text="The footer seen through a camera: corner marks, a blinking REC and a running timecode that shows the real time in Islamabad." />
      <FooterViewfinder />
      <Divider code="Option 4" name="Film strip" text="The footer as a strip of film. Sprocket holes run along both edges and the content sits in three frames." />
      <FooterStrip />
      <div className="opt-divider" style={{ paddingTop: 40 }}>
        <span className="label" style={{ color: "var(--muted)" }}>Current footer</span>
        <p style={{ margin: 0, maxWidth: 620, color: "var(--soft)", fontSize: 17, lineHeight: 1.5 }}>The footer the site has now is just below.</p>
      </div>
    </>
  );
}
