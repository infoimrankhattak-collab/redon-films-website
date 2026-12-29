// What the website chatbot knows. Everything is read from src/content/site.ts,
// so when the site content changes, the chatbot's answers change with it.
import { site, projects, team, verticals, clients, credits, steps, sectors } from "@/content/site";

export const contactLine = `Email ${site.email}, call or WhatsApp ${site.phone}, or visit us at ${site.address}.`;

/** Plain-text brief about Redon Films, used as the AI model's reference material. */
export function companyBrief(): string {
  const lines: string[] = [];
  lines.push(`# ${site.legalName} (${site.name})`);
  lines.push(site.description);
  lines.push(`Tagline: ${site.tagline}`);
  lines.push(`Positioning: ${site.positioning}`);
  lines.push("");
  lines.push("## Contact");
  lines.push(`Email: ${site.email}`);
  lines.push(`Phone / WhatsApp: ${site.phone} (${site.whatsapp})`);
  lines.push(`Address: ${site.address}`);
  lines.push(`Contact page: /contact (visitors can send a project brief there)`);
  lines.push(`Social: ${site.socials.map((s) => `${s.name} ${s.href}`).join(", ")}`);
  lines.push("");
  lines.push("## Media 360: the seven disciplines");
  for (const v of verticals) {
    lines.push(`- ${v.key}. ${v.name} (page section /#v-${v.slug}): ${v.text} Services: ${v.services.join(", ")}.`);
  }
  lines.push("");
  lines.push("## How a brief moves through the studio (Ideas to Impact)");
  for (const s of steps) lines.push(`${s.n} ${s.name}: ${s.text}`);
  lines.push("");
  lines.push(`## Sectors served\n${sectors.join(", ")}`);
  lines.push(`## Clients and partners\n${clients.join(", ")}`);
  lines.push("");
  lines.push("## Featured work (each has a page at /work/<slug>)");
  for (const p of projects) {
    lines.push(`- ${p.name} for ${p.client} (/work/${p.slug}): ${p.summary} ${p.body.join(" ")}`);
  }
  lines.push("");
  lines.push("## More credits");
  for (const [client, what, kind] of credits) lines.push(`- ${client}: ${what} (${kind})`);
  lines.push("");
  lines.push("## Team");
  for (const t of team) lines.push(`- ${t.name}, ${t.role}. ${t.bio}`);
  return lines.join("\n");
}

// ---------- Built-in answers (no AI needed) ----------
// Used when no AI key is set, or on hosting without a server (the static GoDaddy build).

export type LocalAnswer = { text: string; links?: { label: string; href: string }[] };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9+&\s]/g, " ").replace(/\s+/g, " ").trim();
// Short keywords must match a whole word ("pr" must not match "print"); longer ones also match as a word start.
const has = (q: string, words: string[]) => words.some((w) => new RegExp(`\\b${w}${w.length <= 3 ? "\\b" : ""}`).test(q));

export function localAnswer(question: string): LocalAnswer {
  const q = norm(question);
  if (!q) return { text: "Ask me anything about Redon Films: what we do, our work, the team, or how to reach us." };

  if (has(q, ["hi", "hello", "hey", "salam", "assalam", "aoa", "good morning", "good evening"]) && q.split(" ").length <= 4) {
    return { text: `Hello! I'm the Redon Films assistant. I can tell you about our services, our work, the team, or how to start a project. What would you like to know?` };
  }

  // A team member by name
  const person = team.find((t) => {
    const parts = norm(t.name).split(" ").filter((w) => w.length > 2);
    return parts.some((w) => q.includes(w));
  });
  if (person) return { text: `${person.name} is ${person.role} at Redon Films. ${person.bio}`, links: [{ label: "Meet the team", href: "/#team" }] };

  // A project or client by name
  const project = projects.find((p) => {
    const keys = [p.slug.replace(/-/g, " "), norm(p.name), norm(p.client)].flatMap((k) => k.split(" ")).filter((w) => w.length > 3 && !["story", "project", "film", "service", "fund", "universal", "society", "report", "annual", "symposium", "connectivity"].includes(w));
    return keys.some((w) => q.includes(w));
  });
  if (project) {
    return {
      text: `${project.name} (${project.client}): ${project.summary}`,
      links: [{ label: `See ${project.name}`, href: `/work/${project.slug}` }],
    };
  }

  if (has(q, ["contact", "email", "phone", "call", "number", "whatsapp", "reach", "address", "where", "located", "location", "office", "visit"])) {
    return {
      text: `You can reach Redon Films by email at ${site.email}, by phone or WhatsApp on ${site.phone}, or visit the studio at ${site.address}.`,
      links: [{ label: "Contact page", href: "/contact" }, { label: "WhatsApp us", href: site.whatsapp }],
    };
  }

  if (has(q, ["price", "pricing", "cost", "quote", "budget", "rate", "charge", "fee", "how much", "hire", "start a project", "brief", "work with", "book"])) {
    return {
      text: `Every project is quoted on its brief, so the quickest way to a price is to tell us what you need: the goal, the audience, the timeline and a rough budget. ${contactLine}`,
      links: [{ label: "Send a brief", href: "/contact" }],
    };
  }

  if (has(q, ["print", "printing", "press", "heidelberg", "offset", "brochure", "merch", "packaging"])) {
    const v = verticals.find((x) => x.slug === "print")!;
    return { text: `${v.text} Services include ${v.services.join(", ")}.`, links: [{ label: "In-house print", href: "/#v-print" }] };
  }

  // A specific discipline
  const vertical = verticals.find((v) => {
    const words = [v.slug, norm(v.short), ...norm(v.name).split(" ")].filter((w) => w.length > 3 && !["media", "creative", "production"].includes(w));
    const extra: Record<string, string[]> = {
      film: ["video", "documentar", "commercial", "tvc", "animation", "photograph", "shoot"],
      communications: ["pr", "campaign", "strategy", "advocacy", "awareness", "public relations"],
      design: ["brand", "logo", "identity", "graphic", "report", "illustrat"],
      digital: ["website", "web", "software", "social media", "seo", "marketing", "ads"],
      events: ["event", "conference", "launch", "exhibition", "symposium", "stage"],
      training: ["training", "workshop", "course", "learn", "capacity", "mentor"],
    };
    return has(q, [...words, ...(extra[v.slug] ?? [])]);
  });
  if (vertical) {
    return {
      text: `${vertical.name}: ${vertical.text} That covers ${vertical.services.join(", ")}.`,
      links: [{ label: vertical.name, href: `/#v-${vertical.slug}` }],
    };
  }

  if (has(q, ["service", "offer", "do you do", "what do", "capabilit", "media 360", "disciplin", "speciali"])) {
    return {
      text: `Redon Films is a Media 360 company: one partner for ${verticals.map((v) => v.name.toLowerCase()).join(", ")}. We take a brief from the first idea to the final impact.`,
      links: [{ label: "Media 360", href: "/#capabilities" }],
    };
  }

  if (has(q, ["showreel", "reel"])) {
    return { text: "Our 2026 showreel is on the home page. Press Play in the stream of photos to watch it with sound.", links: [{ label: "Watch the showreel", href: "/#showreel" }] };
  }

  if (has(q, ["work", "portfolio", "project", "case", "example", "documentar"])) {
    return {
      text: `Recent work includes ${projects.map((p) => `${p.name} for ${p.client}`).join("; ")}.`,
      links: [{ label: "See all work", href: "/work" }],
    };
  }

  if (has(q, ["client", "partner", "worked with", "customer", "usaid", "unops", "pta", "embassy"])) {
    return { text: `We've worked with ${clients.join(", ")}, across ${sectors.join(", ").toLowerCase()}.`, links: [{ label: "See our work", href: "/work" }] };
  }

  if (has(q, ["team", "who", "people", "staff", "ceo", "founder", "director", "owner", "run"])) {
    const leads = team.slice(0, 4).map((t) => `${t.name} (${t.role})`).join(", ");
    return { text: `Redon Films is led by ${leads}, with directors, producers and a creative team behind every project.`, links: [{ label: "Meet the team", href: "/#team" }] };
  }

  if (has(q, ["process", "how do you work", "how does it work", "steps", "approach", "timeline"])) {
    return { text: `A brief moves through seven steps: ${steps.map((s) => s.name).join(", ")}. One team carries it from the first idea to the final impact.`, links: [{ label: "Our process", href: "/#process" }] };
  }

  if (has(q, ["about", "company", "redon", "history", "year", "since", "experience", "islamabad", "pakistan"])) {
    return { text: `${site.description} ${site.legalName} has been registered for 10 years.`, links: [{ label: "Media 360", href: "/#capabilities" }] };
  }

  if (has(q, ["job", "career", "hiring", "intern", "vacanc", "join"])) {
    return { text: `For jobs and internships, send your CV and portfolio to ${site.email}.` };
  }

  if (has(q, ["thank", "thanks", "great", "ok", "okay", "bye"])) {
    return { text: "You're welcome! If you'd like to start a project, the contact page is the quickest way to reach us.", links: [{ label: "Contact", href: "/contact" }] };
  }

  return {
    text: `I'm not sure about that one, but the team can help. ${contactLine}`,
    links: [{ label: "Contact page", href: "/contact" }, { label: "WhatsApp us", href: site.whatsapp }],
  };
}

export const suggestions = ["What services do you offer?", "Show me your work", "Do you print in-house?", "How do I get a quote?"];
