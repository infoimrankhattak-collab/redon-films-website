import { projects, verticals } from "@/content/site";

// The homepage shows these four; APT has its own case study section.
export const work = projects.filter((p) => p.slug !== "apt-symposium-2026");
export const short = (k: string) => verticals.find((v) => v.key === k)?.short ?? k;
