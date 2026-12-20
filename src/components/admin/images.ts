import { slugify, UPLOAD_PREFIX } from "@/lib/admin/schema";

export type Pending = { dataUrl: string; base64: string };

/** Images picked in this browser that aren't saved yet, by site path. */
export const pending = new Map<string, Pending>();

const MAX_SIDE = 1800;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("That file isn't an image this browser can read."));
    img.src = url;
  });
}

/** Shrinks a photo to at most 1800px and WebP, and registers it as a pending upload. */
export async function prepareImage(file: File, folder: string, name: string): Promise<{ path: string; w: number; h: number }> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  const img = await loadImage(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
  let dataUrl = canvas.toDataURL("image/webp", 0.84);
  let ext = "webp";
  if (!dataUrl.startsWith("data:image/webp")) {
    // Older Safari can't make WebP.
    dataUrl = canvas.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", 0.86);
    ext = file.type === "image/png" ? "png" : "jpg";
  }
  const base = slugify(name || file.name.replace(/\.[^.]+$/, "")) || "image";
  const path = `${UPLOAD_PREFIX}${slugify(folder)}/${base}-${Date.now().toString(36)}.${ext}`;
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  if (base64.length * 0.75 > 3 * 1024 * 1024) throw new Error("This image is still over 3 MB after shrinking. Please use a smaller one.");
  pending.set(path, { dataUrl, base64 });
  return { path, w, h };
}

/** What <img src> to use for a stored path in the admin. */
export function previewSrc(path: string): string {
  if (!path) return "";
  const p = pending.get(path);
  if (p) return p.dataUrl;
  // Saved uploads may not be live yet, so read them through the admin API.
  if (path.startsWith(UPLOAD_PREFIX)) return `/api/admin/file?path=${encodeURIComponent(path)}`;
  return path;
}

export function youtubeId(input: string): string {
  const s = input.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : s;
}
