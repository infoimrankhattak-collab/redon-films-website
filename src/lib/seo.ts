// Everything search engines read, in one place: page titles and canonical addresses (pageMeta)
// and structured data (the functions below it). Pages pass the results to <JsonLd>.
import type { Metadata } from "next";
import { projects, showreel, site, team, verticals, type Person, type Project } from "@/content/site";
import { films, leaders, projectSeo, type Faq } from "@/content/seo";
import { services, type Service } from "@/content/services";
import type { Article } from "@/content/insights";

export const HOME_TITLE = "Redon Films | Media Production House in Islamabad, Pakistan";
export const SITE_DESCRIPTION =
  "Redon Films is a premium media production house and creative agency in Islamabad: documentaries, corporate video, photography, design, print and events.";

/** Full address of a page or file. */
export const abs = (path: string) => new URL(path, site.url).href;
/** Removes [words](/address/) links, for places that only take plain text. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const DEFAULT_IMAGE = "/images/work/apt/branding-corner.jpg";
export const ogImage = (src = DEFAULT_IMAGE, alt = "Event branding by Redon Films in Islamabad") => ({ url: abs(src), alt });

type PageSeo = { path: string; title: string; description: string; image?: string; imageAlt?: string };

/** Title, description, canonical address and social preview for one page. `path` starts and ends with a slash. */
export function pageMeta({ path, title, description, image, imageAlt, absoluteTitle, article }: PageSeo & { absoluteTitle?: boolean; article?: { published: string; updated?: string } }): Metadata {
  const full = absoluteTitle ? title : `${title} | ${site.name}`;
  const images = [ogImage(image, imageAlt)];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full, description, url: path, siteName: site.name, locale: "en_PK", images,
      ...(article ? { type: "article" as const, publishedTime: article.published, modifiedTime: article.updated ?? article.published, authors: [abs("/about/")] } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", site: "@redonfilms", title: full, description, images },
  };
}

// ---------- Structured data (schema.org) ----------

type Node = Record<string, unknown>;
const ORG = `${site.url}/#organization`;
const WEBSITE = `${site.url}/#website`;
const org = { "@id": ORG };
const personId = (p: Person) => `${site.url}/about/#${slugOf(p.name)}`;
export const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const leadership = team.filter((p) => leaders.includes(p.name));
const serviceId = (s: Service) => `${abs(`/services/${s.slug}/`)}#service`;

/** The company and the website. On every page, always with the same details. */
export function siteGraph(): Node[] {
  return [
    {
      // ProfessionalService is a kind of LocalBusiness, which is a kind of Organization.
      "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
      "@id": ORG,
      name: site.name,
      legalName: site.legalName,
      alternateName: ["Redon Films (Pvt.) Ltd.", "Redon"],
      description: SITE_DESCRIPTION,
      slogan: site.tagline,
      url: abs("/"),
      logo: { "@type": "ImageObject", "@id": `${site.url}/#logo`, url: abs("/images/redon-logo.png"), caption: site.name },
      image: abs(DEFAULT_IMAGE),
      email: site.email,
      telephone: site.phone.replace(/\s/g, ""),
      foundingDate: "2016",
      address: { "@type": "PostalAddress", streetAddress: "Second Floor, F-11 Markaz", addressLocality: "Islamabad", addressRegion: "Islamabad Capital Territory", addressCountry: "PK" },
      hasMap: site.googleListing,
      areaServed: [{ "@type": "City", name: "Islamabad" }, { "@type": "Country", name: "Pakistan" }],
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: site.phone.replace(/\s/g, ""), email: site.email, url: abs("/contact/"), areaServed: "PK" },
      sameAs: site.socials.map((s) => s.href),
      knowsAbout: verticals.map((v) => v.name),
      employee: leadership.map((p) => ({ "@type": "Person", "@id": personId(p), name: p.name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog", name: "Media production and creative services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": serviceId(s), name: s.name, url: abs(`/services/${s.slug}/`) } })),
      },
    },
    { "@type": "WebSite", "@id": WEBSITE, url: abs("/"), name: site.name, alternateName: ["Redon", "redonfilms.com"], description: SITE_DESCRIPTION, publisher: org, inLanguage: "en" },
  ];
}

export function webPage({ path, title, description, image, type = "WebPage", about }: PageSeo & { type?: string; about?: Node }): Node {
  return {
    "@type": type, "@id": `${abs(path)}#webpage`, url: abs(path), name: title, description,
    isPartOf: { "@id": WEBSITE }, about: about ?? org, inLanguage: "en",
    ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: abs(image) } }),
  };
}

export type Crumb = { name: string; path: string };
export const breadcrumbs = (trail: Crumb[]): Node => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});

export const people = (): Node[] =>
  leadership.map((p) => ({
    "@type": "Person", "@id": personId(p), name: p.name, jobTitle: p.role, worksFor: org, description: p.profile ?? p.bio, url: personId(p),
    ...(p.photo && { image: abs(p.photo) }),
  }));

export const faqPage = (faqs: Faq[]): Node => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
});

export const serviceNode = (s: Service): Node => ({
  "@type": "Service", "@id": serviceId(s), name: s.name, serviceType: s.name, description: s.description, url: abs(`/services/${s.slug}/`), image: abs(s.image),
  provider: org, areaServed: [{ "@type": "City", name: "Islamabad" }, { "@type": "Country", name: "Pakistan" }],
  hasOfferCatalog: { "@type": "OfferCatalog", name: s.name, itemListElement: s.includes.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.name, description: i.text } })) },
});

function video(id: string, name: string, description: string): Node[] {
  const f = films[id];
  if (!f) return [];
  return [{
    "@type": "VideoObject", "@id": `https://www.youtube.com/watch?v=${id}`, name, description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`],
    uploadDate: f.uploaded, duration: f.length,
    embedUrl: `https://www.youtube.com/embed/${id}`, url: `https://www.youtube.com/watch?v=${id}`,
    publisher: org, inLanguage: "en",
  }];
}

/** The films on a project page. */
export const projectVideos = (p: Project): Node[] => [
  ...(p.youtubeId ? video(p.youtubeId, p.filmTitle ?? `${p.name}: film`, p.summary) : []),
  ...(p.moreFilms ?? []).flatMap((f) => video(f.youtubeId, f.title, `${f.title}, from the project ${p.name} by Redon Films.`)),
];
export const showreelVideo = () => video(showreel.youtubeId, "Redon Films showreel 2026", "Highlights from films, events and campaigns by Redon Films, a media production house in Islamabad, Pakistan.");

export const articleNode = (a: Article): Node => ({
  "@type": "Article", "@id": `${abs(`/insights/${a.slug}/`)}#article`, headline: a.title, description: a.description, image: abs(a.image),
  datePublished: a.published, dateModified: a.updated ?? a.published, articleSection: a.topic, inLanguage: "en",
  author: { "@type": "Organization", "@id": ORG, name: site.name, url: abs("/about/") }, publisher: org, mainEntityOfPage: { "@id": `${abs(`/insights/${a.slug}/`)}#webpage` },
});

export const itemList = (name: string, items: { name: string; path: string }[]): Node => ({
  "@type": "ItemList", name, itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: abs(x.path) })),
});

export const projectMeta = (p: Project) => ({
  path: `/work/${p.slug}/`,
  title: projectSeo[p.slug]?.title ?? p.name,
  description: projectSeo[p.slug]?.description ?? p.summary,
  image: p.image,
  imageAlt: p.imageAlt,
});
export const projectsBySlug = (slugs: string[]) => slugs.flatMap((s) => projects.filter((p) => p.slug === s));
