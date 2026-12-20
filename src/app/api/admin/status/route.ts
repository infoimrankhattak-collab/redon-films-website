import type { NextRequest } from "next/server";
import { deployState } from "@/lib/admin/github";
import { currentUser, fail, json } from "@/lib/admin/request";

export async function GET(req: NextRequest) {
  if (!currentUser(req)) return json({ error: "Please sign in again." }, 401);
  const sha = req.nextUrl.searchParams.get("sha") ?? "";
  if (!/^[0-9a-f]{40}$/.test(sha)) return json({ error: "Bad commit" }, 400);
  try {
    return json(await deployState(sha));
  } catch (e) {
    return fail(e);
  }
}
