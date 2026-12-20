import type { NextRequest } from "next/server";
import { readRaw } from "@/lib/admin/github";
import { currentUser, fail, json } from "@/lib/admin/request";

const TYPES: Record<string, string> = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml" };

// Shows uploaded images that are saved but not yet live on the site.
export async function GET(req: NextRequest) {
  if (!currentUser(req)) return json({ error: "Please sign in again." }, 401);
  const path = req.nextUrl.searchParams.get("path") ?? "";
  if (!/^\/images\/[A-Za-z0-9/_.-]+$/.test(path) || path.includes("..")) return json({ error: "Bad path" }, 400);
  const type = TYPES[path.split(".").pop()!.toLowerCase()];
  if (!type) return json({ error: "Not an image" }, 400);
  try {
    const file = await readRaw(`public${path}`);
    if (!file) return json({ error: "Not found" }, 404);
    return new Response(file.bytes, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "private, max-age=600",
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
      },
    });
  } catch (e) {
    return fail(e);
  }
}
