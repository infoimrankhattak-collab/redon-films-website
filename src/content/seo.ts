// Search details for each project page and film. The visible names and texts stay in site.ts.
// When you add a project to site.ts, add it here too: without an entry it falls back to its name and summary.

export type ProjectSeo = {
  /** Shown in search results, before "| Redon Films". Aim for under 50 characters. */
  title: string;
  /** Shown under the title in search results. Aim for 120 to 160 characters. */
  description: string;
  /** Slugs from services.ts, the most relevant first. */
  services: string[];
};

export const projectSeo: Record<string, ProjectSeo> = {
  "apt-symposium-2026": {
    title: "APT Symposium 2026, Islamabad: Event Management",
    description: "How Redon Films ran the three-day APT Symposium 2026 at the Serena Hotel, Islamabad: identity, venue, stage, 11 sessions, coverage and the report book.",
    services: ["event-management", "branding-graphic-design", "photography-videography"],
  },
  "pakistan-policy-film": {
    title: "Internet Access in Pakistan: Policy Documentary",
    description: "A documentary for the Internet Society on how community networks can bring rural Pakistan online, filmed in Jhuggiwala, Pakpattan, Islamabad and Rawalpindi.",
    services: ["documentary-production", "strategic-communications"],
  },
  "ccc-policy-dialogue": {
    title: "Connectivity Policy Dialogue, Islamabad: Event",
    description: "A one-day policy dialogue at the Serena Hotel, Islamabad, for the Internet Society, Ministry of IT & Telecom and USF. Identity, stage, print, film and photos.",
    services: ["event-management", "branding-graphic-design", "corporate-video-production"],
  },
  "ccc-training-workshop": {
    title: "Community Networks Training Workshop at PTA",
    description: "Two days of training at the Pakistan Telecommunication Authority, Islamabad, with the Internet Society. Redon Films planned, branded and photographed it.",
    services: ["event-management", "training-capacity-building", "photography-videography"],
  },
  "ccc-sargodha-workshop": {
    title: "Rural Digital Skills Workshop, Sargodha",
    description: "A hands-on networking workshop in Sargodha for the Internet Society and NRSP, where rural participants made cables, set up routers and built small networks.",
    services: ["training-capacity-building", "event-management", "photography-videography"],
  },
  "pakistan-peering-roadshow": {
    title: "Pakistan Peering Roadshow, Islamabad: Event",
    description: "Event management for the Pakistan Peering Community Roadshow with the Internet Society, PTA and Nayatel at the Ramada Hotel, Islamabad, on 20 February 2025.",
    services: ["event-management", "branding-graphic-design", "photography-videography"],
  },
  "universal-acceptance-day-2025": {
    title: "Universal Acceptance Day 2025, Islamabad: Event",
    description: "An accessible event at the National Incubation Center, Islamabad: management, branding, audio-visual, sign language on stage and coverage by Redon Films.",
    services: ["event-management", "branding-graphic-design", "photography-videography"],
  },
  "haidri-beverages": {
    title: "Haidri Beverages: Corporate Photography, Islamabad",
    description: "Corporate photography in Islamabad for Haidri Beverages, a PepsiCo bottler: staff portraits, team pictures, quality awards, industry and community visits.",
    services: ["photography-videography"],
  },
  "ix-technical-workshop": {
    title: "IX Technical Workshop & RPKI, Lahore: Event",
    description: "Three days in Lahore for network engineers, with the Internet Society, PTA, PITB and APNIC. Redon Films managed the workshop and the RPKI session.",
    services: ["event-management", "training-capacity-building"],
  },
  "bat-for-a-chance": {
    title: "Bat for a Chance: Girls' Cricket Short Film",
    description: "A short film and photography for Pakistan Alliance for Girls Education on Achieve, a programme that brought cricket and life skills to 50 girls in Islamabad.",
    services: ["documentary-production", "photography-videography"],
  },
  "usf-independence-day": {
    title: "USF Independence Day Celebration 2026: Event Film",
    description: "The 79th Azadi Digital Celebration at the Universal Service Fund with the Ministry of IT & Telecom: the stage, the cake and a hand-painted map of Pakistan.",
    services: ["event-management", "photography-videography"],
  },
  "unops-pakistan-floods": {
    title: "Pakistan Floods: UNOPS Film and Photo Story",
    description: "Families in Sindh after the 2022 floods, and the relief that reached them. A film and photo story with UNOPS from the flooded canal banks of Shahdadkot.",
    services: ["documentary-production", "strategic-communications"],
  },
  "unops-female-police": {
    title: "Women in Policing: UNOPS Film and Photo Story",
    description: "The women training to join Pakistan's police and the new dormitories planned for them. A film and photo story with UNOPS from Sheikhupura and Shahdadpur.",
    services: ["documentary-production", "strategic-communications"],
  },
  werise: {
    title: "WeRISE, Islamabad: Women in Technology Event",
    description: "A day on the digital empowerment of women in Pakistan with the Internet Society and PTA: two panels, a GSMA keynote and training for 30 young women.",
    services: ["event-management", "training-capacity-building"],
  },
  "disability-policy-exchange": {
    title: "Pakistan-U.S. Disability Exchange: Documentary",
    description: "A 21-minute documentary and photographs following leaders from Pakistan through Oregon and California on a disability policy exchange for the U.S. Embassy.",
    services: ["documentary-production", "photography-videography"],
  },
  emirates: {
    title: "Emirates A380 in Islamabad: Film & Photography",
    description: "Trackside and in the cabin for the first Airbus A380 to land in Pakistan, on 8 July 2018, plus photography of Emirates' golf tournament.",
    services: ["photography-videography", "corporate-video-production"],
  },
  "lasoona-brave": {
    title: "Lasoona BRAVE Project: Documentary, Swat",
    description: "A documentary for Lasoona with community stories from Swat and Nowshera, Khyber Pakhtunkhwa, told by the people and places themselves.",
    services: ["documentary-production"],
  },
  "connecting-pakistan": {
    title: "Connecting Pakistan: Lasbela Documentary",
    description: "A documentary for the Internet Society about a solar-powered learning lab in Lasbela, Balochistan, and the girls changing their futures there.",
    services: ["documentary-production", "photography-videography"],
  },
  "pta-annual-report": {
    title: "PTA Annual Report 2026: Design, Print & Film",
    description: "Creative design, layout, infographics, printing and film for the Pakistan Telecommunication Authority's Annual Report 2026, its 30 Years Commemorative Edition.",
    services: ["printing-publication-design", "branding-graphic-design", "corporate-video-production"],
  },
};

/**
 * Upload day and length of each film on youtube.com/redonfilms, read from the channel on 29 December 2026.
 * Google needs the upload day before it can show a film in results, so a film that isn't listed here gets no video markup.
 * TODO: Connecting Pakistan (pLVISbOugOI, 4:49) needs its exact upload day, from YouTube Studio.
 */
export const films: Record<string, { uploaded: string; length: string }> = {
  "9K3ZePqtDLw": { uploaded: "2026-12-29T12:21:45Z", length: "PT1M47S" },
  "7mdrPi4nxg0": { uploaded: "2026-12-29T08:21:27Z", length: "PT5M31S" },
  yyHvFyobJ7Q: { uploaded: "2026-12-29T08:00:07Z", length: "PT4M47S" },
  mZw8tTSUVD4: { uploaded: "2026-12-29T07:57:23Z", length: "PT2M32S" },
  lFp7lpJm6os: { uploaded: "2026-12-29T07:25:14Z", length: "PT3M1S" },
  "5J60e3CANW0": { uploaded: "2026-12-29T07:18:38Z", length: "PT2M25S" },
  FcRTogr3Vxc: { uploaded: "2026-12-29T07:09:42Z", length: "PT1M" },
  YF4my13xHKY: { uploaded: "2026-12-29T06:58:19Z", length: "PT1M7S" },
  "caX-pOHgYVA": { uploaded: "2026-12-29T06:56:22Z", length: "PT2M" },
  "9S0Wi2GasO0": { uploaded: "2026-12-29T06:49:15Z", length: "PT3M56S" },
  gQbUZz6FAXQ: { uploaded: "2026-12-29T06:30:45Z", length: "PT5M7S" },
  u43gHEzVxsY: { uploaded: "2026-12-29T06:29:57Z", length: "PT5M21S" },
  Dm0WnFOSLLM: { uploaded: "2026-12-29T06:29:04Z", length: "PT5M4S" },
  // The channel feed no longer lists the exact time for these three, only the day.
  gbciphLl34M: { uploaded: "2026-12-29", length: "PT4M14S" },
  w5WJqn8lrqo: { uploaded: "2026-12-29", length: "PT3M1S" },
  r5wmD8Pzcek: { uploaded: "2026-12-29", length: "PT1M44S" },
};

/** Leaders named in the structured data: only people whose title is confirmed (see the TODOs beside `team` in site.ts). */
export const leaders = ["Imran Karim Khattak", "Omer Jafri", "Rimsha Shabbir", "Jawad Hussain Shah", "Rayyan Bin Asim", "Faisal Rehman Khan"];

export type Faq = { q: string; a: string };

/** Six common questions, shown at the end of the About page. Links are written as [words](/address/). */
export const companyFaqs: Faq[] = [
  {
    q: "Which is a premium media production company in Islamabad?",
    a: "Redon Films is a premium media production house and integrated creative agency based in F-11 Markaz, Islamabad. One team handles film, photography, design, printing, digital, communications and events. Its clients include the Pakistan Telecommunication Authority, the Universal Service Fund, the Internet Society, UNOPS and Emirates. You can judge the quality yourself in [our work](/work/).",
  },
  {
    q: "Where can I hire a professional video production company in Pakistan?",
    a: "You can hire Redon Films from anywhere in Pakistan or abroad. The studio is in Islamabad and its crews have filmed in Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan. We plan, shoot, edit, grade and subtitle [corporate videos](/services/corporate-video-production/) and commercials. To get a quote, [send a short brief](/contact/) or WhatsApp +92 333 2057534.",
  },
  {
    q: "Who produces corporate documentaries in Pakistan?",
    a: "Redon Films produces documentaries for institutions, development organisations and companies in Pakistan. Examples include [Connecting Pakistan](/work/connecting-pakistan/), filmed in Lasbela for the Internet Society, and the [Lasoona BRAVE Project](/work/lasoona-brave/), filmed in Swat and Nowshera. See how we work on our [documentary production](/services/documentary-production/) page.",
  },
  {
    q: "Which company provides professional photography and videography in Islamabad?",
    a: "Redon Films provides corporate, event and product photography and videography in Islamabad. We photographed the people of [Haidri Beverages](/work/haidri-beverages/), all three days of the [APT Symposium 2026](/work/apt-symposium-2026/) and the first [Emirates A380](/work/emirates/) to land in Pakistan. Read more about [photography and videography](/services/photography-videography/).",
  },
  {
    q: "Where can organisations produce awareness and advocacy campaigns?",
    a: "Government bodies, UN agencies and NGOs can plan and produce a whole campaign with Redon Films. We set the audience and message, then make the films, design, print, social content and events that carry it. Start with our [strategic communications](/services/strategic-communications/) page.",
  },
  {
    q: "Which company provides complete media production and creative services in Pakistan?",
    a: "Redon Films covers the full range under one roof: film and video, photography, branding and design, printing on its own Heidelberg press, websites and digital marketing, communications, events and training. One brief goes to one team, so nothing is lost between suppliers. See [all services](/services/).",
  },
];
