import Image from "next/image";
import type { Vertical } from "@/content/site";

// The picture for a vertical: a photo where we have one, otherwise a drawn piece
// (CMYK plates for print, an interface grid for digital).
export default function VerticalArt({ v, sizes = "40vw", priority = false }: { v: Vertical; sizes?: string; priority?: boolean }) {
  if (v.image) {
    return <Image src={v.image} alt={v.imageAlt ?? ""} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />;
  }
  if (v.art === "print") {
    return (
      <div className="vart vart-print" role="img" aria-label="Four colour plates, cyan, magenta, yellow and black, in register">
        <span style={{ background: "#00a3e0" }} /><span style={{ background: "#e6007e" }} />
        <span style={{ background: "#ffe100" }} /><span style={{ background: "#1a1a1a" }} />
        <i className="vart-bar" aria-hidden="true">{["#00a3e0", "#e6007e", "#ffe100", "#1a1a1a", "#dd4738", "#f0efea"].map((c) => <b key={c} style={{ background: c }} />)}</i>
      </div>
    );
  }
  return (
    <div className="vart vart-digital" role="img" aria-label="A website layout being built">
      <div className="vart-win">
        <span className="vart-dots"><b /><b /><b /></span>
        <span className="vart-h" /><span className="vart-p" /><span className="vart-p short" />
        <span className="vart-cards"><b /><b /><b /></span>
      </div>
      <span className="vart-cursor" aria-hidden="true" />
    </div>
  );
}
