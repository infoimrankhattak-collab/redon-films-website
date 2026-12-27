import Image from "next/image";

export type Photo = { src: string; alt: string; w: number; h: number };

// Split any number of photos into rows of two or three, so no row is ever left half empty.
function rows(photos: Photo[]): Photo[][] {
  const n = photos.length;
  const pairs = n % 3 === 0 ? 0 : n % 3 === 2 ? 1 : n >= 4 ? 2 : 0;
  const out: Photo[][] = [];
  let i = 0;
  for (let k = 0; k < pairs; k++, i += 2) out.push(photos.slice(i, i + 2));
  for (; i < n; i += 3) out.push(photos.slice(i, i + 3));
  return out;
}

// A photo block that always closes as a clean rectangle. Each photo takes a share of its row equal to its own
// proportions, so every photo in a row has the same height, nothing is cropped and all edges line up.
export default function PhotoBlock({ photos, stack = false }: { photos: Photo[]; /** Beside text: landscape photos sit on top of each other. */ stack?: boolean }) {
  const portrait = photos.some((p) => p.h > p.w);
  const list = stack && !portrait ? photos.map((p) => [p]) : stack ? [photos] : rows(photos);
  return (
    <div className={`pblock${stack ? " is-stack" : ""}`}>
      {list.map((row) => (
        <div key={row[0].src} className="pblock-row">
          {row.map((p) => (
            <figure key={p.src} style={{ flexGrow: p.w / p.h, aspectRatio: `${p.w} / ${p.h}` }}>
              <Image src={p.src} alt={p.alt} fill sizes={stack ? "(max-width: 900px) 100vw, 50vw" : `(max-width: 700px) 100vw, ${row.length === 1 ? 100 : row.length === 2 ? 60 : 40}vw`} />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
