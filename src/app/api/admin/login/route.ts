import type { NextRequest } from "next/server";
import { adminConfigured, checkLogin, createSession, SESSION_COOKIE } from "@/lib/admin/auth";
import { json, sameOrigin } from "@/lib/admin/request";

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 400);
  const cfg = adminConfigured();
  if (!cfg.ok) return json({ error: `The admin isn't set up yet. Missing settings: ${cfg.missing.join(", ")}.` }, 503);
  let body: { name?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  const name = typeof body.name === "string" ? body.name : "";
  const password = typeof body.password === "string" ? body.password : "";
  const user = checkLogin(name, password);
  if (!user) {
    // Slow down password guessing.
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: "That name and password don't match." }, 401);
  }
  const session = createSession(user);
  const res = json({ name: user });
  res.headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=${session.value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${session.maxAge}${
      req.nextUrl.protocol === "https:" ? "; Secure" : ""
    }`,
  );
  return res;
}
