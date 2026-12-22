import Image from "next/image";
import Link from "next/link";
import { work, short } from "./data";

// Option L: a moving mosaic. Three columns of project tiles drift slowly up and down in opposite
// directions, edge to edge. Point at the wall and it stops so you can pick one.
export default function MosaicColumns() {
  const cols = [work, [...work.slice(2), ...work.slice(0, 2)], [...work.slice(1), work[0]]];
  return (
    <section className="mc" aria-label="Selected work">
      {cols.map((col, c) => (
        <div key={c} className={`mc-col${c === 1 ? " is-down" : ""}`}>
          <div className="mc-track">
            {[...col, ...col].map((p, i) => (
              <Link key={`${p.slug}-${i}`} href={`/work/${p.slug}`} className={`mc-t${i % 2 ? " is-tall" : ""}`} tabIndex={i >= col.length ? -1 : undefined} aria-hidden={i >= col.length || undefined} data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
                <Image src={p.image} alt="" fill sizes="(max-width: 900px) 50vw, 33vw" style={{ objectFit: "cover" }} />
                <span className="mc-cap">
                  <span className="label">{p.category}</span>
                  <span className="mc-name display">{p.name}</span>
                  <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
