import Image from "next/image";
import Link from "next/link";
import { work, short } from "./data";

// Option B: a "Top 4" row in the style of a streaming service, huge outlined numbers
// behind tall posters. Hover a poster and it widens to show the project.
export default function WorkTop() {
  return (
    <section className="wk-top" aria-label="Selected work">
      <div className="wk-top-head">
        <span className="wk-top-badge display">Top<b>4</b></span>
        <span className="display wk-top-h">Top projects from Redon Films</span>
      </div>
      <ol className="wk-top-row">
        {work.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="wk-top-item" data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
              <span className="wk-top-n display" aria-hidden="true">{i + 1}</span>
              <span className="wk-top-card">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 70vw, 40vw" style={{ objectFit: "cover" }} />
                <span className="wk-top-info">
                  <span className="wk-top-cat label">{p.category}</span>
                  <span className="wk-top-name display">{p.name}</span>
                  <span className="wk-top-sum">{p.summary}</span>
                  <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
