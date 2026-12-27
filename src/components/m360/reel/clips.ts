import { projects } from "@/content/site";

// The reel's raw material: our real projects (and their real films where we have them), plus the training studio.
export type Clip = { key: string; label: string; client: string; line: string; image: string; alt: string; youtubeId?: string; href?: string; verb: string };

const verbs: Record<string, string> = {
  "apt-symposium-2026": "We stage summits.",
  "pakistan-policy-film": "We put policy on camera.",
  "ccc-policy-dialogue": "We set the table for change.",
  "ccc-training-workshop": "We bring people to the table.",
  "ccc-sargodha-workshop": "We bring skills to villages.",
  "pakistan-peering-roadshow": "We connect the connectors.",
  "unops-pakistan-floods": "We go where the water is.",
  "unops-female-police": "We film the firsts.",
  "disability-policy-exchange": "We follow the journey.",
  "universal-acceptance-day-2025": "We make room for everyone.",
  werise: "We give women the floor.",
  "haidri-beverages": "We photograph the people.",
  "ix-technical-workshop": "We manage the workshop.",
  "bat-for-a-chance": "We film the game.",
  "usf-independence-day": "We celebrate the country.",
  emirates: "We catch the landing.",
  "lasoona-brave": "We tell their stories.",
  "connecting-pakistan": "We go where others don't.",
  "pta-annual-report": "We print the record.",
};

export const clips: Clip[] = [
  ...projects.map((p) => ({
    key: p.slug, label: p.name, client: p.client, line: p.summary, image: p.image, alt: p.imageAlt, youtubeId: p.youtubeId, href: `/work/${p.slug}`,
    verb: verbs[p.slug] ?? "We make it matter.",
  })),
  { key: "studio", label: "Workshops", client: "Training & capacity building", line: "Media and communication training for teams across Pakistan.", image: "/images/studio.jpg", alt: "A Redon Films workshop session", verb: "We train the people." },
];
