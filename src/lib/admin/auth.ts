import { createHmac, timingSafeEqual } from "node:crypto";

// Accounts come from the ADMIN_USERS environment variable:
//   ADMIN_USERS="Imran:long-password-1,Omer:long-password-2"
// Sessions are signed with ADMIN_SECRET (any long random string).

export const SESSION_COOKIE = "redon_admin";
const SESSION_DAYS = 7;

type Account = { name: string; password: string };

function accounts(): Account[] {
  return (process.env.ADMIN_USERS ?? "")
    .split(",")
    .map((pair) => pair.trim())
    .filter(Boolean)
    .map((pair) => {
      const i = pair.indexOf(":");
      return i > 0 ? { name: pair.slice(0, i).trim(), password: pair.slice(i + 1) } : null;
    })
    .filter((a): a is Account => !!a && a.password.length > 0);
}

function secret(): string | null {
  const s = process.env.ADMIN_SECRET ?? "";
  return s.length >= 16 ? s : null;
}

export function adminConfigured(): { ok: boolean; missing: string[] } {
  const missing: string[] = [];
  if (!accounts().length) missing.push("ADMIN_USERS");
  if (!secret()) missing.push("ADMIN_SECRET");
  if (!process.env.GITHUB_TOKEN) missing.push("GITHUB_TOKEN");
  return { ok: missing.length === 0, missing };
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Returns the account's display name if the name and password match. */
export function checkLogin(name: string, password: string): string | null {
  let found: string | null = null;
  for (const a of accounts()) {
    // Compare every account so timing doesn't reveal which names exist.
    const nameOk = a.name.toLowerCase() === name.trim().toLowerCase();
    const passOk = safeEqual(a.password, password);
    if (nameOk && passOk) found = a.name;
  }
  return found;
}

function sign(payload: string, key: string) {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

export function createSession(name: string): { value: string; maxAge: number } {
  const key = secret();
  if (!key) throw new Error("ADMIN_SECRET is not set");
  const maxAge = SESSION_DAYS * 24 * 3600;
  const payload = Buffer.from(JSON.stringify({ n: name, e: Date.now() + maxAge * 1000 })).toString("base64url");
  return { value: `${payload}.${sign(payload, key)}`, maxAge };
}

/** Returns the signed-in name, or null. Also rejects names no longer in ADMIN_USERS. */
export function readSession(value: string | undefined): string | null {
  const key = secret();
  if (!key || !value) return null;
  const [payload, sig] = value.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload, key))) return null;
  try {
    const { n, e } = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof n !== "string" || typeof e !== "number" || e < Date.now()) return null;
    return accounts().some((a) => a.name === n) ? n : null;
  } catch {
    return null;
  }
}
