// Runs after the static export (npm run build:static). Makes WebP copies of every picture in the sizes that
// src/lib/static-image-loader.ts asks for, then removes the full-size originals that no page uses any more.
// The originals that search engines and social previews need (named by full address in the pages) are kept.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const OUT = "out";
const WIDTHS = [384, 750, 1200, 1920]; // the same as imageSizes + deviceSizes in next.config.ts

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

const pictures = walk(path.join(OUT, "images")).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const jobs = pictures.flatMap((file) => WIDTHS.map((w) => ({ file, w })));

sharp.concurrency(1);
await Promise.all(Array.from({ length: Math.max(2, os.availableParallelism()) }, async () => {
  for (let job; (job = jobs.pop()); ) {
    const rel = path.relative(path.join(OUT, "images"), job.file).replace(/\.(\w+)$/, "-$1");
    const to = path.join(OUT, "_img", `${rel}-${job.w}.webp`);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    await sharp(job.file).rotate().resize({ width: job.w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(to);
  }
}));

// Anything named by its full address (https://…/images/…) or used by a stylesheet stays.
const kept = new Set();
for (const f of walk(OUT)) {
  if (!/\.(html|xml|css|txt)$/.test(f)) continue;
  const re = f.endsWith(".css") ? /()(\/images\/[^"')\s]+)/g : /(https?:\/\/[^/"\s]+)(\/images\/[^"'\\<\s)]+)/g;
  for (const m of fs.readFileSync(f, "utf8").matchAll(re)) kept.add(path.join(OUT, decodeURI(m[2])));
}
const unused = pictures.filter((f) => !kept.has(f));
unused.forEach((f) => fs.rmSync(f));
console.log(`Pictures: ${pictures.length} in ${WIDTHS.length} sizes. Kept ${pictures.length - unused.length} originals.`);
