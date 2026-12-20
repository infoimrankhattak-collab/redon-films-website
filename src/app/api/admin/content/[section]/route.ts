import type { NextRequest } from "next/server";
import { imagePaths, sectionById, tidy, UPLOAD_PREFIX, validate } from "@/lib/admin/schema";
import { commitFiles, readFile, type NewFile } from "@/lib/admin/github";
import { currentUser, fail, json, sameOrigin } from "@/lib/admin/request";

type Ctx = { params: Promise<{ section: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  if (!currentUser(req)) return json({ error: "Please sign in again." }, 401);
  const section = sectionById((await params).section);
  if (!section) return json({ error: "Unknown section" }, 404);
  try {
    const { text, sha } = await readFile(section.file);
    return json({ data: JSON.parse(text), sha });
  } catch (e) {
    return fail(e);
  }
}

const MAX_UPLOAD = 3 * 1024 * 1024;
const UPLOAD_RE = /^\/images\/uploads\/[a-z0-9-]+\/[a-z0-9-]+\.(webp|png|jpg|jpeg|svg)$/;

export async function PUT(req: NextRequest, { params }: Ctx) {
  const user = currentUser(req);
  if (!user) return json({ error: "Please sign in again." }, 401);
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 400);
  const section = sectionById((await params).section);
  if (!section) return json({ error: "Unknown section" }, 404);

  let body: { data?: unknown; sha?: unknown; uploads?: unknown; summary?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "The save was too large or garbled. Try fewer new images at once." }, 400);
  }

  const data = tidy(section.root, body.data);
  const problems: string[] = [];
  validate(section.root, data, "", problems);
  if (problems.length) return json({ error: "Please fix these first.", problems: problems.slice(0, 20) }, 422);

  // Images uploaded with this save must be new files under /images/uploads/ that the content uses.
  const used = new Set<string>();
  imagePaths(section.root, data, used);
  const files: NewFile[] = [];
  const uploads = Array.isArray(body.uploads) ? body.uploads : [];
  for (const u of uploads as { path?: unknown; base64?: unknown }[]) {
    if (typeof u?.path !== "string" || typeof u.base64 !== "string") return json({ error: "Bad upload" }, 400);
    if (!UPLOAD_RE.test(u.path) || !u.path.startsWith(UPLOAD_PREFIX)) return json({ error: `Bad upload name ${u.path}` }, 400);
    if (!used.has(u.path)) continue; // replaced before saving
    if (u.base64.length * 0.75 > MAX_UPLOAD) return json({ error: "An image is over 3 MB even after shrinking. Please use a smaller one." }, 413);
    files.push({ path: `public${u.path}`, base64: u.base64 });
  }

  try {
    // Refuse if someone else saved this section since it was opened.
    const current = await readFile(section.file);
    if (typeof body.sha === "string" && current.sha !== body.sha) {
      return json({ error: "Someone else saved this section while you were editing. Copy your changes, reload, and apply them again." }, 409);
    }
    const text = JSON.stringify(data, null, 2) + "\n";
    if (text === current.text && !files.length) return json({ unchanged: true, sha: current.sha });
    files.unshift({ path: section.file, text });
    const summary = typeof body.summary === "string" && body.summary.trim() ? `: ${body.summary.trim().slice(0, 120)}` : "";
    const commit = await commitFiles(files, `Website edit, ${section.title}${summary}`, user);
    const after = await readFile(section.file);
    return json({ commit, sha: after.sha, data });
  } catch (e) {
    return fail(e);
  }
}
