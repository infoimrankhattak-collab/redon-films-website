import Image from "next/image";
import type { PointerEvent } from "react";
import { verticals, type Vertical } from "@/content/site";
import VerticalArt from "@/components/m360/VerticalArt";

export { verticals };
export const pad = (n: number) => String(n).padStart(2, "0");

// One of our own project photographs per discipline. Digital has none yet, so it keeps its drawing.
export const photos: Record<string, { src: string; alt: string; note: string; pos?: string }> = {
  film: { src: "/images/work/connecting-pakistan/outdoor-session.jpg", alt: "A woman speaks to a circle of women outdoors", note: "Connecting Pakistan" },
  communications: { src: "/images/work/connecting-pakistan/podcast-recording.jpg", alt: "A young woman at a microphone", note: "Connecting Pakistan" },
  design: { src: "/images/work/pta/open3.jpg", alt: "An open spread of the PTA Annual Report 2026", note: "PTA Annual Report 2026" },
  print: { src: "/images/work/pta/stack.jpg", alt: "Printed copies of the PTA Annual Report 2026", note: "PTA Annual Report 2026" },
  events: { src: "/images/work/apt/arch-corridor.jpg", alt: "The lit arch corridor at the APT Symposium 2026", note: "APT Symposium 2026" },
  training: { src: "/images/work/sargodha/cable-making-demo-02.jpg", alt: "A trainer shows participants how to prepare a network cable", note: "Sargodha Workshop" },
};

export function Pic({ v, sizes }: { v: Vertical; sizes: string }) {
  const p = photos[v.slug];
  if (!p) return <VerticalArt v={v} sizes={sizes} />;
  return <Image src={p.src} alt={p.alt} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: p.pos ?? "50% 50%" }} />;
}

export const Kicker = () => <span className="so-kicker">RF / 02 <i aria-hidden="true" /> What we do</span>;

// Choose on hover with a mouse (only when it really moves), on tap elsewhere.
export const pick = (set: () => void) => ({
  onClick: set,
  onFocus: set,
  onPointerMove: (e: PointerEvent) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) set(); },
});
