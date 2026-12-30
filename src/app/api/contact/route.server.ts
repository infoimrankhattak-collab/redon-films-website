// Emails the brief from the contact page to the Redon Films inbox.
//
// It uses the email gateway built into GoDaddy Node.js Hosting, which needs no password and can
// only be reached by the site's own server:
// https://www.godaddy.com/help/send-email-using-nodejs-hosting-43075
// Anywhere else (the Vercel preview, plain cPanel hosting) there is no gateway, so this answers 503
// and the contact page offers the brief by email or WhatsApp instead.
//
// CONTACT_TO changes who receives the briefs. MAIL_GATEWAY is only for testing.
const GATEWAY = process.env.MAIL_GATEWAY || "http://127.0.0.1:2525/api/email/send";
// Base64 only so that address scrapers reading the public repository don't pick it up.
const TO = process.env.CONTACT_TO || Buffer.from("aW5mby5pbXJhbmtoYXR0YWtAZ21haWwuY29t", "base64").toString();

const LIMITS = { name: 120, email: 200, org: 160, kind: 60, when: 160, idea: 5000 } as const;
type Field = keyof typeof LIMITS;

// Best-effort limit per visitor, so the form can't be used to flood the inbox.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (process.env.VERCEL && !process.env.MAIL_GATEWAY) return fail("not_configured", 503);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail("bad_request", 400);
  }
  // People never see this field, so only a bot fills it in. Say yes and send nothing.
  if (body.website) return Response.json({ ok: true });

  const b = {} as Record<Field, string>;
  for (const k of Object.keys(LIMITS) as Field[]) {
    const v = typeof body[k] === "string" ? (body[k] as string).trim().slice(0, LIMITS[k]) : "";
    b[k] = k === "idea" ? v : v.replace(/[\r\n\t]+/g, " ");
  }
  if (!b.name || !b.idea || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(b.email)) return fail("missing_fields", 400);
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon")) return fail("rate_limited", 429);

  const rows: [string, string][] = [
    ["Name", b.name], ["Email", b.email], ["Organisation", b.org || "-"], ["What they have in mind", b.kind || "-"],
    ["Ideal timeline", b.when || "-"], ["The idea", b.idea],
  ];
  try {
    const res = await fetch(GATEWAY, {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({
        to: [TO],
        replyTo: b.email,
        subject: `Website brief from ${b.name}${b.org ? `, ${b.org}` : ""}`,
        text: `New brief from the contact page on redonfilms.com. Reply to this email to answer ${b.name}.\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`,
        html: `<p>New brief from the contact page on redonfilms.com. Reply to this email to answer ${esc(b.name)}.</p><table cellpadding="6">${rows.map(([k, v]) => `<tr><td valign="top"><b>${k}</b></td><td>${esc(v).replace(/\r?\n/g, "<br>")}</td></tr>`).join("")}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`gateway answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form email failed:", err);
    return fail("send_failed", 502);
  }
}
