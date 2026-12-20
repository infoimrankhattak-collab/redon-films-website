import type { NextRequest } from "next/server";
import { adminConfigured } from "@/lib/admin/auth";
import { repoInfo } from "@/lib/admin/github";
import { currentUser, json } from "@/lib/admin/request";

export async function GET(req: NextRequest) {
  const user = currentUser(req);
  const cfg = adminConfigured();
  return json({
    name: user,
    configured: cfg.ok,
    missing: cfg.missing,
    ...(user ? repoInfo() : {}),
  });
}
