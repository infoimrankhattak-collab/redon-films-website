// The page for each discipline (A to G in site.ts). Kept apart from the service texts, so the menu and footer stay light.
const pages: Record<string, string> = {
  A: "/services/#film-video",
  B: "/services/strategic-communications/",
  C: "/services/branding-graphic-design/",
  D: "/services/printing-publication-design/",
  E: "/services/web-development-digital-marketing/",
  F: "/services/event-management/",
  G: "/services/training-capacity-building/",
};
export const disciplineHref = (key: string) => pages[key] ?? "/services/";
