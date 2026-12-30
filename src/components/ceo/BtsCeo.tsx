import Image from "next/image";

const moments = [
  { src: "/images/work/connecting-pakistan/village-aerial.jpg", cap: "On location · Balochistan" },
  { src: "/images/work/apt/branding-corner.jpg", cap: "Show day · APT Symposium 2026" },
  { src: "/images/work/lasoona-clean.jpg", cap: "In the field · Lasoona" },
  { src: "/images/work/lasbela.jpg", cap: "Village shoot · Lasbela" },
  { src: "/images/studio.jpg", cap: "Workshop · the studio" },
];

// Option 4: the CEO on set beside one strong quote, with a strip of on-set moments.
export default function BtsCeo() {
  return (
    <section className="c4">
      <div className="c4-grid">
        <figure className="c4-photo">
          <Image src="/images/team/imran-k-khattak.webp" alt="Imran Karim Khattak" fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover" }} />
          <figcaption className="label">Imran on set · placeholder photo</figcaption>
        </figure>
        <div className="c4-copy">
          <span className="label" style={{ color: "var(--red)" }}>A word from the CEO</span>
          <blockquote className="c4-quote">&ldquo;We don&rsquo;t make content. We make people <em>feel</em> something, and then do something.&rdquo;</blockquote>
          <p className="c4-body">Twenty years, hundreds of shoots, one measure: does it stay with you after the screen goes dark?</p>
          <span className="c4-by"><b>Imran Karim Khattak</b> · Chief Executive Officer</span>
        </div>
      </div>
      <ul className="c4-strip">
        {moments.map((m) => (
          <li key={m.src}><div className="c4-thumb"><Image src={m.src} alt="" fill sizes="20vw" style={{ objectFit: "cover" }} /></div><span>{m.cap}</span></li>
        ))}
      </ul>
    </section>
  );
}
