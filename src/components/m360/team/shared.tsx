import Image from "next/image";
import type { Person } from "@/content/site";

export const initials = (name: string) => name.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");

export function Portrait({ p, sizes }: { p: Person; sizes: string }) {
  return p.photo
    ? <Image src={p.photo} alt={p.name} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: "50% 20%" }} />
    : <span className="to-init display" aria-label={p.name}>{initials(p.name)}</span>;
}
