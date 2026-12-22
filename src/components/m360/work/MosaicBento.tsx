import Image from "next/image";
import Link from "next/link";
import { work, short } from "./data";

// Option I: a bento mosaic. Edge to edge like the team mosaic, but the tiles come in different
// sizes and a few of them carry words and numbers instead of pictures.
function Tile({ p, cls }: { p: (typeof work)[number]; cls: string }) {
  return (
    <Link href={`/work/${p.slug}`} className={`mb-t mb-pic ${cls}`} data-cursor="view" aria-label={`${p.name}, ${p.client}`}>
      <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
      <span className="mb-cap">
        <span className="label">{p.category} · {p.client}</span>
        <span className="mb-name display">{p.name}</span>
        <span className="wk-tags">{p.disciplines.map((k) => <i key={k}>{short(k)}</i>)}</span>
      </span>
    </Link>
  );
}

export default function MosaicBento() {
  const [a, b, c, d] = work;
  return (
    <section className="mb" aria-label="Selected work">
      <Tile p={a} cls="mb-a" />
      <div className="mb-t mb-word mb-red"><span className="display">Selected<br />work</span><span className="label">2016 – 2026</span></div>
      <Tile p={b} cls="mb-b" />
      <div className="mb-t mb-word"><span className="mb-big display">0{work.length}</span><span className="label">Stories told on screen and in print</span></div>
      <Tile p={c} cls="mb-c" />
      <Tile p={d} cls="mb-d" />
      <Link href="/work" className="mb-t mb-word mb-all"><span className="display">All work →</span></Link>
    </section>
  );
}
