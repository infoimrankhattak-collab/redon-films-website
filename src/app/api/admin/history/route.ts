import type { NextRequest } from "next/server";
import { recentEdits } from "@/lib/admin/github";
import { currentUser, fail, json } from "@/lib/admin/request";

export async function GET(req: NextRequest) {
  if (!currentUser(req)) return json({ error: "Please sign in again." }, 401);
  try {
    return json({ items: await recentEdits() });
  } catch (e) {
    return fail(e);
  }
}
