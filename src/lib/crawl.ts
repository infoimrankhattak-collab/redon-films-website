// robots.txt, sitemap.xml and llms.txt. The route files in src/app come in pairs, because the two builds need
// different settings: *.server.ts for Vercel, *.static.ts for the static build (see pageExtensions in next.config.ts).
// Next's own sitemap.ts and robots.ts can't be used: the static export only accepts them with a setting that Vercel's build refuses.
import { articles } from "@/content/insights";
import { companyFaqs } from "@/content/seo";
import { services } from "@/content/services";
import { projects, site } from "@/content/site";
import { SITE_DESCRIPTION, abs, plain } from "@/lib/seo";

// Every search and AI crawler may read the whole site (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and so on).
export function robots() {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${abs("/sitemap.xml")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Every public page, built from the content files: a new project, service or article is added by itself.
// Only articles carry a date, because it is the only date we know to be true.
export function sitemap() {
  const page = (path: string, image?: string, lastmod?: string) =>
    `<url><loc>${esc(abs(path))}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}${image ? `<image:image><image:loc>${esc(abs(image))}</image:loc></image:image>` : ""}</url>`;
  const urls = [
    page("/", "/images/work/apt/branding-corner.jpg"),
    page("/about/", "/images/studio.jpg"),
    page("/services/"),
    ...services.map((s) => page(`/services/${s.slug}/`, s.image)),
    page("/work/"),
    ...projects.map((p) => page(`/work/${p.slug}/`, p.image)),
    page("/insights/"),
    ...articles.map((a) => page(`/insights/${a.slug}/`, a.image, a.updated ?? a.published)),
    page("/contact/"),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}

// A plain-text summary of the company for AI assistants that look for /llms.txt. Google doesn't use it.
export function llmsTxt() {
  const text = [
    `# ${site.name}`, "", `> ${SITE_DESCRIPTION}`, "",
    `${site.legalName}, founded in 2016. ${site.address}, Pakistan. Phone and WhatsApp: ${site.phone}. Email: ${site.email}.`, "",
    "## Services", ...services.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.description}`), "",
    "## Work", ...projects.map((p) => `- [${p.name}](${abs(`/work/${p.slug}/`)}), for ${p.client}: ${p.summary}`), "",
    "## Insights", ...articles.map((a) => `- [${a.title}](${abs(`/insights/${a.slug}/`)}): ${a.description}`), "",
    "## Common questions", ...companyFaqs.flatMap((f) => [`### ${f.q}`, plain(f.a), ""]),
    "## Company", `- [About](${abs("/about/")})`, `- [Contact](${abs("/contact/")})`, "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
