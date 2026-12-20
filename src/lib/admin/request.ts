import type { NextRequest } from "next/server";
import { readSession, SESSION_COOKIE } from "./auth";
import { GitHubError } from "./github";

export function currentUser(req: NextRequest): string | null {
  return readSession(req.cookies.get(SESSION_COOKIE)?.value);
}

export const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

/** Mutating requests must come from the admin page itself. */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  return req.headers.get("x-redon-admin") === "1" && (!origin || origin === req.nextUrl.origin);
}

export function fail(e: unknown) {
  if (e instanceof GitHubError) {
    const status = e.status === 409 || e.status === 422 ? 409 : e.status === 404 ? 404 : 502;
    const hint =
      e.status === 401 || e.status === 403
        ? " The GitHub token may have expired or lack write access."
        : "";
    return json({ error: e.message + hint }, status);
  }
  console.error(e);
  return json({ error: "Something went wrong on the server." }, 500);
}
