// Website chatbot: answers visitors' questions about Redon Films with Claude.
//
// Needs ANTHROPIC_API_KEY in the Vercel project's environment variables.
// Without it this returns 503 and the chat widget falls back to its built-in answers.
//
// The ".server.ts" name keeps this route out of the static GoDaddy build
// (see pageExtensions in next.config.ts), which has no server to run it.
import Anthropic from "@anthropic-ai/sdk";
import { companyBrief } from "@/components/chat/knowledge";
import { site } from "@/content/site";

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";
const MAX_TURNS = 12; // messages of history sent to the model
const MAX_CHARS = 1000; // per visitor message

const SYSTEM = `You are the website assistant for Redon Films, an integrated Media 360 creative, communications and production company in Islamabad, Pakistan. You answer visitors' questions on redonfilms.com.

How to answer:
- Use only the reference material below. If it doesn't cover something (prices, availability, dates, anything not listed), say you don't have that detail and point the visitor to the team: email, phone/WhatsApp or the contact page.
- Never invent projects, clients, prices, awards, numbers or people.
- Keep replies short and warm: two to four sentences, plain text, no Markdown headings or tables. A short list is fine when listing services.
- When it helps, mention a page path from the reference (for example /work/connecting-pakistan or /contact); the site turns paths into links.
- When someone wants to hire Redon or get a quote, encourage them to send a brief on /contact or WhatsApp.
- Reply in the visitor's language (English or Urdu, including Roman Urdu).
- Stay on Redon Films and its work. Politely decline unrelated requests.

<reference>
${companyBrief()}
</reference>`;

// Best-effort per-visitor limit, so the endpoint can't be used to run up the API bill.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 30;
}

type Turn = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let turns: Turn[];
  try {
    const body = (await req.json()) as { messages?: unknown };
    turns = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m): m is Turn => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "")
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const client = new Anthropic();
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 2000,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    cache_control: { type: "ephemeral" },
    system: SYSTEM,
    messages: turns,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      let sent = false;
      stream.on("text", (t) => {
        sent = true;
        controller.enqueue(encoder.encode(t));
      });
      stream
        .finalMessage()
        .then((msg) => {
          if (!sent || msg.stop_reason === "refusal") {
            controller.enqueue(encoder.encode(`Sorry, I can't help with that here. The team can: email ${site.email} or WhatsApp ${site.phone}.`));
          }
          controller.close();
        })
        .catch((err) => {
          console.error("chat error", err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : err);
          if (!sent) controller.enqueue(encoder.encode("\u0000ERROR"));
          controller.close();
        });
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
