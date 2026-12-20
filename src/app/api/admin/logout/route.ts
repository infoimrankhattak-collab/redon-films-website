import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin/auth";
import { json, sameOrigin } from "@/lib/admin/request";

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 400);
  const res = json({ ok: true });
  res.headers.append("Set-Cookie", `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`);
  return res;
}
