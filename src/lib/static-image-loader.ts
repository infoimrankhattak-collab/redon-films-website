// Used only by the static build (npm run build:static). Points each picture at a ready-made WebP
// in the right size; scripts/static-images.mjs creates those files after the build.
export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  if (!/^\/images\/.+\.(jpe?g|png|webp)$/i.test(src)) return src;
  return `/_img${src.slice("/images".length).replace(/\.(\w+)$/, "-$1")}-${width}.webp`;
}
