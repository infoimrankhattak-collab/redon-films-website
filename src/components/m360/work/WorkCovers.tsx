import Image from "next/image";
import Link from "next/link";
import { work } from "./data";

// Option G: every project as a magazine cover, with a masthead, issue number and cover lines.
// A nod to the print floor. Point at a cover and it lifts off the table.
export default function WorkCovers() {
  return (
    <section className="wk-mg" aria-label="Selected work">
      {work.map((p, i) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className="wk-mg-cover" data-cursor="view" style={{ ["--r" as string]: `${[-2, 1.5, -1, 2][i % 4]}deg` }} aria-label={`${p.name}, ${p.client}`}>
          <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectFit: "cover" }} />
          <span className="wk-mg-shade" aria-hidden="true" />
          <span className="wk-mg-mast display">Redon</span>
          <span className="wk-mg-issue label"><span>No. 0{i + 1}</span><span>{p.category}</span></span>
          <span className="wk-mg-lines">
            <span className="wk-mg-kick label">{p.client}</span>
            <span className="wk-mg-name display">{p.name}</span>
            <span className="wk-mg-sum">{p.summary}</span>
          </span>
          <span className="wk-mg-code" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><b>{p.code}</b></span>
        </Link>
      ))}
    </section>
  );
}
