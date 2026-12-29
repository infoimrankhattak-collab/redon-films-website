// The 22 names from Imran's list, 29 Dec 2026. White versions of the genuine logo files.
// s: size correction, so every logo looks equally heavy.
export type Logo = { name: string; short?: string; src?: string; w?: number; h?: number; s?: number; group: "gov" | "dev" | "corp" };
const f = (n: string) => `/images/clients/white/${n}.png`;
export const logos: Logo[] = [
  { name: "Government of Pakistan", src: f("government-of-pakistan"), w: 261, h: 300, s: 1.3, group: "gov" },
  { name: "Emirates", src: f("emirates"), w: 434, h: 300, s: 1.18, group: "corp" },
  { name: "UNOPS", src: f("unops"), w: 900, h: 132, s: .9, group: "dev" },
  { name: "Pakistan Telecommunication Authority", short: "PTA", src: f("pta"), w: 373, h: 253, s: 1.05, group: "gov" },
  { name: "USAID", src: f("usaid"), w: 900, h: 269, s: 1.05, group: "dev" },
  { name: "British High Commission, Islamabad", src: f("british-high-commission"), w: 512, h: 420, s: 1.4, group: "gov" },
  { name: "Telenor", src: f("telenor"), w: 325, h: 300, s: .95, group: "corp" },
  { name: "Internet Society", src: f("internet-society"), w: 900, h: 300, s: 1, group: "dev" },
  { name: "Ministry of IT & Telecom", src: f("ministry-of-it-telecom"), w: 660, h: 267, s: 1.12, group: "gov" },
  { name: "U.S. Embassy", src: f("us-department-of-state"), w: 420, h: 420, s: 1.25, group: "gov" },
  { name: "UNFPA", src: f("unfpa"), w: 645, h: 300, s: 1.12, group: "dev" },
  { name: "Virgin Atlantic", src: f("virgin-atlantic"), w: 900, h: 216, s: 1, group: "corp" },
  { name: "Universal Service Fund", src: f("universal-service-fund"), w: 446, h: 420, s: 1.3, group: "gov" },
  { name: "International Rescue Committee", src: f("international-rescue-committee"), w: 900, h: 225, s: 1.0, group: "dev" },
  { name: "Pakistan Digital Authority", src: f("pakistan-digital-authority"), w: 799, h: 300, s: 1.0, group: "gov" },
  { name: "Global Digital Inclusion Partnership", short: "GDIP", src: f("global-digital-inclusion-partnership"), w: 900, h: 166, s: 1.05, group: "dev" },
  { name: "Pepsi", src: f("pepsi"), w: 300, h: 300, s: .98, group: "corp" },
  { name: "PAGE Foundation", src: f("page-foundation"), w: 716, h: 300, s: 1.02, group: "dev" },
  { name: "National Productivity Organization", src: f("npo-pakistan"), w: 549, h: 300, s: 0.95, group: "gov" },
  { name: "LASOONA", src: f("lasoona"), w: 702, h: 300, s: 1.12, group: "dev" },
  { name: "Sindh People's Housing for Flood Affectees", src: f("sphf"), w: 550, h: 300, s: 1.15, group: "gov" },
  { name: "Social Development Direct", src: f("social-development-direct"), w: 900, h: 260, s: 1.02, group: "dev" },
];
