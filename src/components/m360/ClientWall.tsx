import type { CSSProperties } from "react";
import Image from "next/image";
import { clientLogos } from "@/content/site";

// RF / 04 · Clients. A black wall with a fine grid and one white logo in each box.
export default function ClientWall() {
  return (
    <section aria-labelledby="clients-h" className="cw">
      <ul>
        <li className="cw-head">
          <span className="cw-kicker">RF / 04 <i aria-hidden="true" /> Our clients &amp; partners</span>
          <h2 id="clients-h">Trusted by <em>the names you know.</em></h2>
        </li>
        {clientLogos.map((l) => (
          // The same visual area for every logo, whether it is wide or square.
          <li key={l.name}><Image src={l.src} alt={l.name} width={l.w} height={l.h} sizes="240px" style={{ "--k": (Math.sqrt(l.w / l.h) * l.s).toFixed(3) } as CSSProperties} /></li>
        ))}
      </ul>
    </section>
  );
}
