// Site content. The editable parts live in ./data/*.json, which the admin panel
// at /admin edits (it commits the JSON back to GitHub and the site rebuilds).
// Types and the few fixed bits (menu, services) stay here.
import companyData from "./data/company.json";
import projectsData from "./data/projects.json";
import teamData from "./data/team.json";
import clientsData from "./data/clients.json";
import media360Data from "./data/media360.json";
import statsData from "./data/stats.json";

export type Company = {
  name: string;
  legalName: string;
  url: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  tagline: string;
  positioning: string;
  description: string;
  socials: { name: string; href: string }[];
};

export const site: Company = companyData;

export type Project = {
  slug: string;
  code: string;
  client: string;
  title: string;
  name: string;
  summary: string;
  body: string[];
  quote?: string;
  tags: string[];
  discipline: string;
  category: "Documentary" | "Event" | "Design";
  image: string;
  imageAlt: string;
  youtubeId?: string;
  facts?: { label: string; value: string }[];
  featured?: boolean;
  /** Media 360 verticals (A–G) this project used. */
  disciplines: string[];
};

export const projects: Project[] = projectsData as Project[];

export const services = [
  { name: "Film & production", text: "Documentaries, brand films and campaign content, from the first conversation to the final colour grade." },
  { name: "Media & coverage", text: "Event photography and video that give a story life beyond the day." },
  { name: "Design & print", text: "Brand identities, publications and print, from concept to finished product." },
  { name: "Events & experiences", text: "Launches, conferences and ceremonies, with creative direction, production and coordination." },
  { name: "Training & mentorship", text: "Practical programmes in filmmaking, photography and communication skills." },
];

export type Person = { name: string; role: string; photo?: string; bio: string; focus: string[] };

export const team: Person[] = teamData as Person[];

export type ClientLogo = { name: string; src: string; w: number; h: number; tonal?: boolean };

export const clientLogos: ClientLogo[] = clientsData.logos as ClientLogo[];

export const clients: string[] = clientsData.names;

/** [client, what we did, type] */
export const credits: (readonly [string, string, string])[] = clientsData.credits.map(
  (c) => [c.client, c.what, c.type] as const,
);

export const menu = [
  { n: "01", label: "Media 360", sub: "Seven disciplines, one partner", href: "/#capabilities" },
  { n: "02", label: "In-house print", sub: "Our Heidelberg press", href: "/#print" },
  { n: "03", label: "Work", sub: "Ideas that made an impact", href: "/work" },
  { n: "04", label: "Process", sub: "From idea to impact", href: "/#process" },
  { n: "05", label: "Team", sub: "The people behind it", href: "/#team" },
  { n: "06", label: "Contact", sub: "Bring us a real brief", href: "/contact" },
];

// THE SEVEN VERTICALS (Media 360).
export type Vertical = {
  key: string; slug: string; name: string; short: string; line: string; text: string;
  services: string[]; image?: string; imageAlt?: string; art?: "print" | "digital";
};
export const verticals: Vertical[] = media360Data.verticals as Vertical[];

// Ideas to Impact: how one brief moves through the studio.
export type Step = { n: string; name: string; text: string; uses: string[] };
export const steps: Step[] = media360Data.steps;

export const sectors: string[] = media360Data.sectors;

// Numbers section under the hero. Shown only when every figure has a value.
export type Stat = { value: string | null; label: string; note?: string };
export const stats: { lead: Stat; cards: Stat[]; row: Stat[] } = statsData;
export const statsReady = [stats.lead, ...stats.cards, ...stats.row].every((s) => s.value);
