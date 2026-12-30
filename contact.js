"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// s2/src/app/api/contact/route.server.ts
var route_server_exports = {};
__export(route_server_exports, {
  POST: () => POST
});
module.exports = __toCommonJS(route_server_exports);
var GATEWAY = process.env.MAIL_GATEWAY || "http://127.0.0.1:2525/api/email/send", TO = process.env.CONTACT_TO || Buffer.from("aW5mby5pbXJhbmtoYXR0YWtAZ21haWwuY29t", "base64").toString(), LIMITS = { name: 120, email: 200, org: 160, kind: 60, when: 160, idea: 5e3 }, hits = /* @__PURE__ */ new Map();
function limited(ip) {
  let now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 6e4);
  return recent.push(now), hits.size > 5e3 && hits.clear(), hits.set(ip, recent), recent.length > 5;
}
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), fail = (error, status) => Response.json({ error }, { status });
async function POST(req) {
  if (process.env.VERCEL && !process.env.MAIL_GATEWAY) return fail("not_configured", 503);
  let body;
  try {
    if (body = await req.json(), !body || typeof body != "object") throw new Error();
  } catch {
    return fail("bad_request", 400);
  }
  if (body.website) return Response.json({ ok: !0 });
  let b = {};
  for (let k of Object.keys(LIMITS)) {
    let v = typeof body[k] == "string" ? body[k].trim().slice(0, LIMITS[k]) : "";
    b[k] = k === "idea" ? v : v.replace(/[\r\n\t]+/g, " ");
  }
  if (!b.name || !b.idea || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(b.email)) return fail("missing_fields", 400);
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon")) return fail("rate_limited", 429);
  let rows = [
    ["Name", b.name],
    ["Email", b.email],
    ["Organisation", b.org || "-"],
    ["What they have in mind", b.kind || "-"],
    ["Ideal timeline", b.when || "-"],
    ["The idea", b.idea]
  ];
  try {
    let res = await fetch(GATEWAY, {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(2e4),
      body: JSON.stringify({
        to: [TO],
        replyTo: b.email,
        subject: `Website brief from ${b.name}${b.org ? `, ${b.org}` : ""}`,
        text: `New brief from the contact page on redonfilms.com. Reply to this email to answer ${b.name}.

${rows.map(([k, v]) => `${k}: ${v}`).join(`
`)}`,
        html: `<p>New brief from the contact page on redonfilms.com. Reply to this email to answer ${esc(b.name)}.</p><table cellpadding="6">${rows.map(([k, v]) => `<tr><td valign="top"><b>${k}</b></td><td>${esc(v).replace(/\r?\n/g, "<br>")}</td></tr>`).join("")}</table>`
      })
    });
    if (!res.ok) throw new Error(`gateway answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return Response.json({ ok: !0 });
  } catch (err) {
    return console.error("Contact form email failed:", err), fail("send_failed", 502);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  POST
});
