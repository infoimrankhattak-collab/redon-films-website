// All site content lives here until a CMS (e.g. Sanity) is connected.
// Source: www.redonfilms.com and the APT 2026 event report.

export const site = {
  name: "Redon Films",
  legalName: "Redon Films (Private) Limited",
  url: "https://redonfilms.com",
  email: "info@redonfilms.com",
  phone: "+92 333 2057534",
  whatsapp: "https://wa.me/923332057534",
  address: "Second Floor, F-11 Markaz, Islamabad",
  /** The Google Business Profile, as linked from the previous website. */
  googleListing: "https://share.google/5LIjk2VitSuqMdxxr",
  tagline: "Media 360. Ideas to Impact.",
  positioning: "An integrated Media 360, creative, communications & production company.",
  description:
    "Redon Films is an integrated Media 360 company in Islamabad, Pakistan: film and video, strategic communications, design and branding, in-house printing, digital, events and training, from the first idea to the final impact.",
  socials: [
    { name: "Instagram", href: "https://instagram.com/redonfilms" },
    { name: "LinkedIn", href: "https://pk.linkedin.com/company/redonfilms" },
    { name: "YouTube", href: "https://www.youtube.com/redonfilms" },
    { name: "Facebook", href: "https://facebook.com/redonfilms" },
    { name: "X", href: "https://x.com/redonfilms" },
  ] as const,
};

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
  category: "Documentary" | "Event" | "Design" | "Photography";
  image: string;
  imageAlt: string;
  /** Always a video from Redon's own channel, youtube.com/redonfilms. */
  youtubeId?: string;
  /** Name shown on the player when a project has more than one film. */
  filmTitle?: string;
  moreFilms?: { title: string; youtubeId: string; poster: string }[];
  /** The still shown before the film plays, when it should not be the main picture. */
  poster?: string;
  /** Photos from the event itself, shown as a gallery on the project page. */
  gallery?: { src: string; alt: string; w: number; h: number }[];
  /** Step by step, what Redon built for the project. */
  scope?: { title: string; text: string; points?: string[]; photos: { src: string; alt: string; w: number; h: number }[] }[];
  /** Optional headings for the scope and gallery sections (defaults suit an event). */
  scopeHead?: { label: string; title: string; em: string; text: string };
  galleryHead?: { label: string; title: string; em: string };
  /** Headline numbers for the project. */
  results?: { value: string; label: string }[];
  facts?: { label: string; value: string }[];
  featured?: boolean;
  /** Where to read more, on the client's own site. */
  link?: { label: string; href: string };
  /** Media 360 verticals (A–G) this project used. */
  disciplines: string[];
};

export const projects: Project[] = [
  {
    slug: "apt-symposium-2026",
    disciplines: ["F", "C", "A", "B"],
    category: "Event",
    code: "RF / 005",
    client: "Asia-Pacific Telecommunity · Universal Service Fund",
    title: "APT Symposium 2026 on Digital Transformation and the Universal Service Fund",
    name: "APT Symposium 2026",
    summary:
      "Three days, eleven sessions and delegates from across the Asia-Pacific. We managed the symposium from scratch: identity, venue, arrival, stage, programme, evenings, coverage and the final report.",
    body: [
      "The Asia-Pacific Telecommunity (APT) Symposium 2026 on Digital Transformation and the Universal Service Fund brought policymakers, regulators, USF administrators, industry and international organisations to Islamabad from 13 to 15 October 2026. It was organised by APT and hosted by the Ministry of IT & Telecom and the Universal Service Fund, Pakistan.",
      "Redon Films managed the event from the first sketch to the last photograph. We created the look, built and branded the venue at the Serena Hotel, ran registration and the delegate experience, staged the opening ceremony and eleven sessions, and looked after the evenings in between.",
      "Everything carried one identity: an Islamabad cityscape set against a glowing digital grid, with the #APT2026 hashtag and the APT, Ministry of IT & Telecom and USF logos on every surface, from the lobby to the stage screens. The event closed with a full report book covering every session, the venue, the press coverage and the social media results.",
    ],
    quote: "Connecting people. Enabling inclusion.",
    tags: ["Event management", "Identity & key artwork", "Venue build & branding", "Registration & delegates", "Programme & stage", "Coverage", "Report book"],
    discipline: "Event management, from scratch",
    image: "/images/work/apt/branding-corner.jpg",
    imageAlt: "#APT2026 branding corner with logo wall at the Serena Hotel, Islamabad",
    youtubeId: "caX-pOHgYVA",
    poster: "/images/work/apt/backdrop.jpg",
    gallery: [
      { src: "/images/work/apt/backdrop.jpg", alt: "Media wall with APT, Ministry of IT & Telecom and USF logos", w: 1888, h: 1150 },
      { src: "/images/work/apt/session-speaker.jpg", alt: "A speaker presenting during one of the sessions", w: 935, h: 624 },
      { src: "/images/work/apt/souvenir-presentation.jpg", alt: "A souvenir presented to a speaker on stage", w: 935, h: 624 },
      { src: "/images/work/apt/welcome-dinner-table.jpg", alt: "Delegates at the welcome dinner", w: 920, h: 778 },
    ],
    scope: [
      {
        title: "The look",
        text: "We created the symposium identity: Islamabad's landmarks set against an illuminated digital grid, joining national identity with connectivity. It ran as a static design across print and as two screen animations on stage.",
        points: ["Key artwork and #APT2026 hashtag", "Static design and two screen animations", "One identity on every surface"],
        photos: [{ src: "/images/work/apt/main-stage-wide.jpg", alt: "The key artwork on the main stage screens", w: 1462, h: 747 }],
      },
      {
        title: "The hall",
        text: "We laid out Shamadan Hall at the Serena Hotel: sofa lounges for dignitaries facing the stage, delegates behind them at draped tables with country flags and name plates, and a stage with lounge chairs, a podium and LED screens.",
        points: ["Dignitary lounges and delegate seating", "Country flags and name plates", "Stage, podium and LED screens"],
        photos: [{ src: "/images/work/apt/hall-lounges-large.jpg", alt: "Dignitary sofa lounges set out in Shamadan Hall", w: 1206, h: 802 }, { src: "/images/work/apt/hall-tables-large.jpg", alt: "Draped delegate tables under purple uplighting", w: 1192, h: 802 }],
      },
      {
        title: "Arrival",
        text: "Delegates were met at a custom branded registration counter with its own backdrop, and a concierge point for enquiries and lost property ran for all three days. Everyone wore colour-coded passes carrying the symposium logos.",
        points: ["Branded registration desk and concierge", "Colour-coded lanyards and delegate badges", "Table flags for each APT member country"],
        photos: [{ src: "/images/work/apt/registration-desk.jpg", alt: "Branded registration desk with the symposium backdrop", w: 1888, h: 1150 }, { src: "/images/work/apt/delegate-lanyards.jpg", alt: "Colour-coded delegate and media lanyards", w: 931, h: 1129 }],
      },
      {
        title: "The walk in",
        text: "Illuminated white arches and a red carpet led delegates from registration to the hall, past branded skyline walls, standees and purple uplighting. In the lobby, a branding corner with a chequered logo wall and 3-foot #APT2026 letters became the event's photo spot.",
        points: ["8 digital standees, 7 × 3 ft", "12 roll-up standees, 6 × 2.5 ft", "25 ambiance lights", "Two 15 × 10 ft media walls", "Branding corner with 3-foot letters"],
        photos: [{ src: "/images/work/apt/arch-corridor.jpg", alt: "Lit arches over a red carpet leading delegates to the hall", w: 1888, h: 1142 }, { src: "/images/work/apt/branding-corner.jpg", alt: "#APT2026 letters and logo wall in the hotel lobby", w: 1888, h: 1029 }],
      },
      {
        title: "Three days on stage",
        text: "We ran the programme: the opening ceremony with the Minister of IT & Telecom, then eleven sessions with 45 speakers from across the region, through to the closing session and the group photograph. Speakers and delegates were thanked with hand-painted Multani blue pottery plates, traditional rugs and acrylic shields.",
        points: ["Opening ceremony and 11 sessions", "45 speakers", "Multani blue pottery, rugs and shields as souvenirs"],
        photos: [{ src: "/images/work/apt/opening-group.jpg", alt: "Dignitaries on stage at the opening ceremony", w: 1008, h: 760 }, { src: "/images/work/apt/plate-presentation.jpg", alt: "A hand-painted plate in its presentation box, given on stage at the opening ceremony", w: 842, h: 507 }],
      },
      {
        title: "The evenings",
        text: "Delegates were hosted at a welcome dinner and cultural evening at 1969 Restaurant on 13 October, and a networking dinner at Monal Downtown on 14 October.",
        points: ["Welcome dinner and cultural evening, 1969 Restaurant", "Networking dinner, Monal Downtown"],
        photos: [{ src: "/images/work/apt/welcome-dinner-group.jpg", alt: "Delegates together at the welcome dinner", w: 935, h: 796 }, { src: "/images/work/apt/networking-dinner.jpg", alt: "Delegates at the networking dinner above the city", w: 771, h: 618 }],
      },
      {
        title: "Coverage and the report",
        text: "Our crews photographed and filmed all three days. The symposium was carried live and in bulletins on PTV News, Geo, ARY, Express, Dunya, Hum and other channels, and across the national press and social media. We closed it with a full event report book.",
        points: ["Photography and video of every session", "Coverage across 10 TV channels", "Full event report book"],
        photos: [{ src: "/images/work/apt/group-photo.jpg", alt: "Group photograph of symposium participants", w: 1885, h: 1180 }],
      },
    ],
    results: [
      { value: "3", label: "Days" },
      { value: "11", label: "Sessions" },
      { value: "45", label: "Speakers" },
      { value: "200+", label: "Participants" },
      { value: "70+", label: "International participants" },
      { value: "37,980", label: "LinkedIn impressions" },
    ],
    facts: [
      { label: "Dates", value: "13–15 Oct 2026" },
      { label: "Sessions", value: "11" },
      { label: "Participants", value: "200+" },
      { label: "Venue", value: "Shamadan Hall, Serena Hotel, Islamabad" },
      { label: "Our role", value: "Event management from scratch" },
    ],
    featured: true,
  },
  {
    // Stills are frames from the raw footage (Digital Dera b-roll and drone shots). Nobody is named in captions.
    slug: "pakistan-policy-film",
    disciplines: ["A", "B"],
    category: "Documentary",
    code: "RF / 006",
    client: "Internet Society",
    title: "The last mile, on camera.",
    name: "Pakistan Policy Film",
    summary: "Making the Internet More Accessible in Pakistan: a documentary for the Internet Society on how community networks can bring rural Pakistan online.",
    body: [
      "Around four in ten Pakistanis are still offline. This film for the Internet Society explains how a new licensing framework lets social enterprises and nonprofits run community-centred networks, and what that means for rural and remote areas.",
      "We filmed in Jhuggiwala and Pakpattan, and in Islamabad and Rawalpindi, with the people closest to the problem: farmers, community network founders and the officials shaping the policy.",
    ],
    quote: "Connectivity, from the policy room to the field.",
    tags: ["Documentary film", "Interviews", "Field production", "Aerial filming", "Digital inclusion"],
    discipline: "Documentary",
    image: "/images/work/ppf/digital-dera-group-01.jpg",
    imageAlt: "A village elder and children giving a thumbs up at Digital Dera",
    youtubeId: "9S0Wi2GasO0",
    scopeHead: { label: "On location", title: "From the village", em: "to the policy room.", text: "Two sides of one story, filmed by one crew." },
    scope: [
      {
        title: "Digital Dera",
        text: "In the village we filmed the people a community network is for: farmers at work, elders at the dera and children who will grow up online. Slow-motion b-roll at 100 fps on the Sony FX3 gave the everyday moments room to breathe.",
        points: ["Interviews with farmers and the founder of Digital Dera", "B-roll on Sony FX3 and A7 III in 4K S-Log3"],
        photos: [{ src: "/images/work/ppf/digital-dera-conversation.jpg", alt: "Villagers in conversation at the dera", w: 1800, h: 1012 }, { src: "/images/work/ppf/digital-dera-elder.jpg", alt: "A village elder smiling during a conversation", w: 1800, h: 1012 }],
      },
      {
        title: "The policy voices",
        text: "We sat down with the people shaping the licensing framework, including the CEO of the Universal Service Fund and the Director General of PTA, and filmed aerials over Islamabad to set the scene.",
        points: ["Interviews with the CEO of USF and the Director General of PTA", "Drone aerials over Islamabad"],
        photos: [{ src: "/images/work/ppf/islamabad-faisal-mosque-wide.jpg", alt: "Aerial of Faisal Mosque and the Margalla Hills, Islamabad", w: 1800, h: 1012 }],
      },
    ],
    galleryHead: { label: "From the footage", title: "More from", em: "the shoot." },
    gallery: [{ src: "/images/work/ppf/digital-dera-group-02.jpg", alt: "Children and a village elder cheering for the camera", w: 1800, h: 1012 }, { src: "/images/work/ppf/digital-dera-wheel.jpg", alt: "A fodder cutter at work in the village", w: 1800, h: 1012 }, { src: "/images/work/ppf/digital-dera-calf.jpg", alt: "A calf resting in the village", w: 1800, h: 1012 }, { src: "/images/work/ppf/islamabad-faisal-mosque-close.jpg", alt: "Faisal Mosque from the air", w: 1800, h: 1012 }],
    facts: [
      { label: "Filmed in", value: "Jhuggiwala, Pakpattan, Islamabad and Rawalpindi" },
      { label: "Cameras", value: "Sony FX3 and Sony A7 III, 4K S-Log3" },
      { label: "Also", value: "Drone aerials and 100 fps slow motion" },
      { label: "Featuring", value: "CEO, Universal Service Fund · Director General, PTA · Founder, Digital Dera · farmers in the field" },
    ],
    results: [
      { value: "4", label: "Shooting locations" },
      { value: "4K", label: "Ultra HD, shot in S-Log3" },
      { value: "100", label: "fps slow motion" },
    ],
  },
  {
    // Facts from Imran and from what is printed at the event. People pictured are not named: nobody has confirmed names.
    slug: "ccc-policy-dialogue",
    disciplines: ["F", "C", "A"],
    category: "Event",
    code: "RF / 007",
    client: "Internet Society · Ministry of IT & Telecom · Universal Service Fund",
    title: "Community-Centered Connectivity Policy Dialogue",
    name: "Community-Centered Connectivity Policy Dialogue",
    summary: "A one-day event that brought policy and rural communities into one room at the Serena Hotel, Islamabad. We handled everything, from design to final execution.",
    body: [
      "On 15 December 2025, the Community-Centered Connectivity Policy Dialogue looked at how community networks can bring rural Pakistan online. We organised it for the Internet Society, the Ministry of IT & Telecom and the Universal Service Fund.",
      "Redon Films took it from the first design to the final execution: the event identity, the stage and hall, the printed material, the running of the day, the promo film and the photography.",
    ],
    quote: "One day, one hall, one team behind it.",
    tags: ["Event management", "Event identity", "Stage & screen", "Print & branding", "Promo film", "Photography"],
    discipline: "Event management, design to execution",
    image: "/images/work/ccc/hall-full.jpg",
    imageAlt: "A full hall at the Community-Centered Connectivity Policy Dialogue, Serena Hotel, Islamabad",
    youtubeId: "gbciphLl34M",
    poster: "/images/work/ccc/promo-poster.jpg",
    facts: [
      { label: "Date", value: "15 December 2025" },
      { label: "Venue", value: "Serena Hotel, Islamabad" },
      { label: "Our role", value: "Everything, from design to final execution" },
    ],
    scopeHead: { label: "Design to execution", title: "How the day", em: "came together.", text: "One identity and one team, from the first drawing to the last photograph." },
    scope: [
      {
        title: "The look",
        text: "We drew the event as a line illustration of village life, set in white on deep blue and joined by network lines. The same artwork ran from the big screen to the standees.",
        points: ["Illustrated event identity", "Branded roll-up standees"],
        photos: [{ src: "/images/work/ccc/stage-and-backdrop.jpg", alt: "The stage and its illustrated backdrop before guests arrived", w: 2400, h: 1597 }, { src: "/images/work/ccc/standee.jpg", alt: "Roll-up standee with the illustrated event artwork", w: 1065, h: 1600 }],
      },
      {
        title: "The details",
        text: "The identity carried through to what guests held and took home: printed handouts on the tables and commemorative shields.",
        points: ["Printed handouts", "Commemorative shields"],
        photos: [{ src: "/images/work/ccc/commemorative-shields.jpg", alt: "Two commemorative shields made for the day", w: 1600, h: 1065 }, { src: "/images/work/ccc/printed-handouts.jpg", alt: "Printed handouts beside flowers on a table", w: 1600, h: 1065 }],
      },
      {
        title: "The hall",
        text: "Round tables, front-row seating and a full-width stage screen turned the ballroom into a room made for conversation, with a registration desk at the door.",
        points: ["Hall and stage set-up", "Registration desk"],
        photos: [{ src: "/images/work/ccc/hall-before-start.jpg", alt: "Round tables set for guests as the hall begins to fill", w: 1600, h: 1065 }, { src: "/images/work/ccc/registration-desk.jpg", alt: "A guest signing in at the registration desk", w: 1600, h: 1065 }],
      },
      {
        title: "On stage",
        text: "The programme moved from opening remarks to a panel on the policy and regulatory environment, then to an insights session on how digital access transforms rural communities.",
        points: ["Panel: Policy & Regulatory Environment for Community-Centered Connectivity", "Insights Sharing: Unlocking Potential"],
        photos: [{ src: "/images/work/ccc/panel-wide.jpg", alt: "Six panellists on stage in front of the event backdrop", w: 1600, h: 1065 }, { src: "/images/work/ccc/insights-session.jpg", alt: "The Insights Sharing session with its title on screen", w: 1600, h: 1065 }],
      },
      {
        title: "Jhuggiwala, inaugurated",
        text: "The day also held the official inauguration ceremony of the Jhuggiwala Community Network Project, with its own stage artwork and shield.",
        photos: [{ src: "/images/work/ccc/jhuggiwala-inauguration-stage.jpg", alt: "Guests on stage with the inauguration board of the Jhuggiwala Community Network Project", w: 1600, h: 1065 }],
      },
    ],
    galleryHead: { label: "From the event", title: "More from", em: "the day." },
    gallery: [{ src: "/images/work/ccc/speaker-02.jpg", alt: "A speaker at the podium", w: 1600, h: 1065 }, { src: "/images/work/ccc/panel-side-view.jpg", alt: "The panel seen from the side of the stage", w: 1600, h: 1065 }, { src: "/images/work/ccc/speaker-01.jpg", alt: "A speaker opening a session at the podium", w: 1065, h: 1600 }, { src: "/images/work/ccc/hall-front-rows.jpg", alt: "Guests in the front rows", w: 1600, h: 1065 }, { src: "/images/work/ccc/panel-close.jpg", alt: "Two panellists in discussion", w: 1600, h: 1065 }, { src: "/images/work/ccc/speaker-04.jpg", alt: "A speaker presenting at the podium", w: 1600, h: 1065 }, { src: "/images/work/ccc/panel-group.jpg", alt: "Panellists together after the discussion", w: 1600, h: 1065 }, { src: "/images/work/ccc/insights-group.jpg", alt: "Insights Sharing speakers together on stage", w: 1600, h: 1065 }],
  },
  {
    // Title, dates and logos as printed on the backdrop. Venue and role from Imran. The four models and who attended: APP, 25 September 2025.
    // Nobody pictured is named.
    slug: "ccc-training-workshop",
    disciplines: ["F", "C", "A"],
    category: "Event",
    code: "RF / 010",
    client: "Internet Society · Pakistan Telecommunication Authority",
    title: "Community-Centered Connectivity Training Workshop",
    name: "Community-Centered Connectivity Training Workshop",
    summary: "Two days at PTA in Islamabad, where regulators, operators and rural organisations worked out how communities can build and run their own networks. We handled everything.",
    body: [
      "On 22 and 23 September 2025, the Community-Centered Connectivity Training Workshop brought the people who shape Pakistan's internet to one table at the Pakistan Telecommunication Authority. We organised it with the Internet Society and PTA as partners.",
      "Participants came from the Ministry of IT & Telecom, PTA, the Universal Service Fund, rural support programmes and telecom operators. By the end, they had designed four community network models for Pakistan, each meant to be built, run and sustained by local people.",
    ],
    quote: "Two days, four models, one shared table.",
    tags: ["Event management", "Event identity", "Stage & backdrop", "Certificates & shields", "Photography"],
    discipline: "Event management, start to finish",
    image: "/images/work/ccc-pta/participants-table-02.jpg",
    imageAlt: "Participants share a light moment around a table at the training workshop",
    facts: [
      { label: "Dates", value: "22 – 23 September 2025" },
      { label: "Venue", value: "Pakistan Telecommunication Authority, Islamabad" },
      { label: "Partners", value: "Internet Society, PTA and the Global Digital Inclusion Partnership" },
      { label: "Our role", value: "Everything, from planning to photography" },
    ],
    results: [
      { value: "2", label: "Days of training" },
      { value: "4", label: "Community network models designed" },
    ],
    link: { label: "Read the APP news report", href: "https://www.app.com.pk/national/pta-hosts-community-centered-connectivity-workshop/" },
    scopeHead: { label: "Inside the workshop", title: "From first talk", em: "to final model.", text: "How two days moved from listening to building." },
    scope: [
      {
        title: "Setting the scene",
        text: "A deep purple backdrop with a line drawing of a connected village gave the workshop its look, and carried on to the certificates.",
        points: ["Workshop identity and backdrop", "Hall and stage set-up"],
        photos: [{ src: "/images/work/ccc-pta/backdrop-title-speaker.jpg", alt: "A speaker in front of the workshop backdrop with its title and dates", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/hall-wide-01.jpg", alt: "The hall at PTA during a session", w: 1800, h: 1202 }],
      },
      {
        title: "The sessions",
        text: "Speakers opened with the big picture: what community-centered connectivity is, who is still offline, and what a regulator can do about it.",
        points: ["Talks and presentations", "Group activity on the role of the regulator"],
        photos: [{ src: "/images/work/ccc-pta/speaker-podium-02.jpg", alt: "A speaker at the PTA podium beside the opening slide", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/speaker-podium-04.jpg", alt: "A speaker introduces Group Activity 3, The role of the regulator", w: 1800, h: 1013 }],
      },
      {
        title: "Around the table",
        text: "Then the room split into groups. With maps on laptops and mentors at their side, participants planned networks for real places.",
        points: ["Guided group work", "Planning with maps"],
        photos: [{ src: "/images/work/ccc-pta/mentor-helping.jpg", alt: "A mentor helps participants at a laptop", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/participants-map-laptop.jpg", alt: "A group studies a satellite map on a laptop", w: 1800, h: 1013 }],
      },
      {
        title: "On the wall",
        text: "Ideas went up on paper, were questioned by everyone in the room, and came back stronger.",
        photos: [{ src: "/images/work/ccc-pta/chart-writing-02.jpg", alt: "Participants write their ideas on a wall chart", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/chart-discussion.jpg", alt: "A participant explains a point on a wall chart", w: 1800, h: 1013 }],
      },
      {
        title: "The close",
        text: "The workshop ended with certificates for participants and commemorative shields.",
        points: ["Certificates", "Commemorative shields"],
        photos: [{ src: "/images/work/ccc-pta/shield-01.jpg", alt: "A commemorative shield being presented in front of the backdrop", w: 1800, h: 1202 }, { src: "/images/work/ccc-pta/certificate-02.jpg", alt: "A participant receives a certificate", w: 900, h: 506 }],
      },
    ],
    galleryHead: { label: "From the workshop", title: "More from", em: "the two days." },
    gallery: [{ src: "/images/work/ccc-pta/group-photo-outside.jpg", alt: "Participants and organisers together outside", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/participants-table-03.jpg", alt: "A group works around a table", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/group-work-drawing.jpg", alt: "A participant sketches a plan on a large sheet", w: 1800, h: 1202 }, { src: "/images/work/ccc-pta/hall-wide-02.jpg", alt: "Participants listening to a session", w: 1800, h: 1202 }, { src: "/images/work/ccc-pta/speaker-podium-01.jpg", alt: "A speaker presenting at the podium", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/participants-table-01.jpg", alt: "Participants talking during group work", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/chart-writing-01.jpg", alt: "A participant writes on a wall chart", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/session-speaker-02.jpg", alt: "A speaker leading a discussion", w: 1800, h: 1013 }, { src: "/images/work/ccc-pta/group-photo-angle.jpg", alt: "The group photo in front of the workshop backdrop", w: 1800, h: 1013 }],
  },
  {
    // Facts from Imran and from the printed banner. Venue and attendance are not confirmed, so neither is stated. Nobody pictured is named.
    slug: "ccc-sargodha-workshop",
    disciplines: ["F", "C", "A"],
    category: "Event",
    code: "RF / 008",
    client: "Internet Society · National Rural Support Programme (NRSP)",
    title: "Community-Centered Connectivity Sargodha Workshop",
    name: "Community-Centered Connectivity Sargodha Workshop",
    summary: "A two-day rural workshop in Sargodha where people learned to set up routers and switches, make their own cables and build small networks.",
    body: [
      "On 15 and 16 October 2026, people from rural communities came together in Sargodha, Punjab, to learn how a network works and how to build one themselves. The workshop was held for the Internet Society and the National Rural Support Programme.",
      "It was practical from the start. Participants prepared cables, tested them, configured routers and switches, and worked in groups to put small networks together. These are skills they can take home and use in their own villages.",
    ],
    quote: "Learn it by hand. Take it home.",
    tags: ["Rural workshop", "Digital skills", "Community networks", "Event branding", "Photography"],
    discipline: "Workshop & event",
    image: "/images/work/sargodha/cable-making-demo-02.jpg",
    imageAlt: "A trainer shows participants how to prepare a network cable at the Sargodha workshop",
    youtubeId: "5J60e3CANW0",
    poster: "/images/work/sargodha/hall-wide-02.jpg",
    facts: [
      { label: "Dates", value: "15 – 16 October 2026" },
      { label: "Location", value: "Sargodha, Punjab" },
      { label: "Clients", value: "Internet Society and NRSP" },
      { label: "Skills taught", value: "Routers, switches, cabling and small networks" },
    ],
    scopeHead: { label: "Inside the workshop", title: "From first cable", em: "to first network.", text: "Two days of learning by doing, step by step." },
    scope: [
      {
        title: "The basics",
        text: "Sessions opened with a simple question: what is a computer network? Trainers explained it with the real equipment in their hands.",
        points: ["What a network is", "What each device does"],
        photos: [{ src: "/images/work/sargodha/trainer-computer-networks.jpg", alt: "A trainer holds up a cable beside a slide titled What is a Computer Network", w: 1800, h: 1200 }, { src: "/images/work/sargodha/trainer-with-router.jpg", alt: "A trainer explains a router at the front of the room", w: 1200, h: 1800 }],
      },
      {
        title: "Making the cable",
        text: "Participants cut, wired and crimped network cables at the table, with trainers working beside them.",
        points: ["Preparing and crimping cables", "Using the right tools"],
        photos: [{ src: "/images/work/sargodha/cabling-demo.jpg", alt: "A trainer holds up a cable at a table of tools and connectors", w: 1800, h: 1200 }, { src: "/images/work/sargodha/crimping-cable-01.jpg", alt: "A participant uses a crimping tool on a cable", w: 1800, h: 1200 }],
      },
      {
        title: "Testing it",
        text: "A cable is only useful if it carries a signal. Working in pairs, participants connected their cables to a small device and checked their own work.",
        photos: [{ src: "/images/work/sargodha/testing-cable-01.jpg", alt: "Two participants connect a cable to a small network device", w: 1800, h: 1200 }, { src: "/images/work/sargodha/crimping-tool.jpg", alt: "A crimping tool on the table", w: 1800, h: 1200 }],
      },
      {
        title: "Routers, switches and small networks",
        text: "In groups around a laptop, participants opened the settings, configured routers and switches, and connected devices into small working networks.",
        points: ["Configuring routers and switches", "Building small networks"],
        photos: [{ src: "/images/work/sargodha/group-work-laptop-01.jpg", alt: "A group works at a laptop with a network switch on the table", w: 1800, h: 1200 }, { src: "/images/work/sargodha/group-work-laptop-03.jpg", alt: "Participants gather around a laptop during a network exercise", w: 1800, h: 1200 }],
      },
      {
        title: "The look",
        text: "One deep blue identity ran across the workshop, from the banner at the front of the room to the bag and notebook each person used.",
        points: ["Banner", "Bags and notebooks"],
        photos: [{ src: "/images/work/sargodha/banner.jpg", alt: "The workshop banner with its title, dates and place", w: 1800, h: 1200 }, { src: "/images/work/sargodha/workshop-bag.jpg", alt: "A branded workshop bag", w: 1800, h: 1200 }],
      },
    ],
    galleryHead: { label: "From the workshop", title: "More from", em: "the two days." },
    gallery: [{ src: "/images/work/sargodha/hall-wide-02.jpg", alt: "The full room during a session", w: 2400, h: 1600 }, { src: "/images/work/sargodha/group-photo.jpg", alt: "Participants and organisers together on the steps outside", w: 2400, h: 1600 }, { src: "/images/work/sargodha/participants-making-cables.jpg", alt: "Participants working on their cables", w: 1800, h: 1200 }, { src: "/images/work/sargodha/trainer-holding-router.jpg", alt: "A trainer holds up a router", w: 1800, h: 1200 }, { src: "/images/work/sargodha/group-work-laptop-04.jpg", alt: "A trainer helps a group at a laptop", w: 1800, h: 1200 }, { src: "/images/work/sargodha/workshop-notebook.jpg", alt: "A branded workshop notebook and pen", w: 1800, h: 1200 }, { src: "/images/work/sargodha/testing-cable-02.jpg", alt: "Two participants check a finished cable", w: 1800, h: 1200 }, { src: "/images/work/sargodha/shield-presentation.jpg", alt: "A commemorative shield being presented", w: 1800, h: 1200 }],
  },
  {
    // Title, date, venue and logos as printed on the backdrop ("Pakistan Peering Community Roadshow"). Role from Imran. Purpose of the
    // roadshows: internetsociety.org/events/peering-roadshows. Nobody pictured is named. TODO: promo film, when Imran sends the link.
    slug: "pakistan-peering-roadshow",
    disciplines: ["F", "C", "A"],
    category: "Event",
    code: "RF / 011",
    client: "Internet Society · PTA · Nayatel",
    title: "Pakistan Peering Roadshow",
    name: "Pakistan Peering Roadshow",
    summary: "A day for the people who run Pakistan's networks, at the Ramada Hotel, Islamabad. We handled everything, from the stage to the shields.",
    body: [
      "When networks connect to each other directly, the internet gets faster, cheaper and more reliable for everyone. That is called peering, and it depends on people knowing and trusting each other as much as on cables.",
      "On 20 February 2025, the Pakistan Peering Community Roadshow brought that community into one hall, with the Internet Society, the Pakistan Telecommunication Authority and Nayatel. Redon Films took care of the whole event: the look, the stage, the hall, the running of the day and the coverage.",
    ],
    quote: "Better connections start with people in a room.",
    tags: ["Event management", "Event identity", "Stage & backdrop", "Shields & branding", "Photography", "Promo film"],
    discipline: "Event management, start to finish",
    image: "/images/work/peering-roadshow/hall-wide-01.jpg",
    imageAlt: "A speaker walks among the guests at the Pakistan Peering Roadshow in Islamabad",
    facts: [
      { label: "Date", value: "20 February 2025" },
      { label: "Venue", value: "Ramada Hotel, Islamabad" },
      { label: "Partners", value: "Internet Society, PTA and Nayatel" },
      { label: "Our role", value: "Everything, from design to coverage" },
    ],
    link: { label: "About the Internet Society's Peering Roadshows", href: "https://www.internetsociety.org/events/peering-roadshows/" },
    scopeHead: { label: "Start to finish", title: "How the day", em: "came together.", text: "One look and one team, from an empty stage to a full hall." },
    scope: [
      {
        title: "The stage",
        text: "A glowing curve of the Earth, crossed by lines of connection, set the theme. It filled the backdrop and carried on to the standees.",
        points: ["Event identity", "Stage and backdrop"],
        photos: [{ src: "/images/work/peering-roadshow/backdrop-title.jpg", alt: "The event backdrop with its title, date and venue", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/stage-wide.jpg", alt: "The finished stage before guests arrived", w: 1800, h: 1200 }],
      },
      {
        title: "The details",
        text: "Guests were welcomed at a branded registration desk, and engraved shields were ready for the close.",
        points: ["Registration desk and standees", "Commemorative shields"],
        photos: [{ src: "/images/work/peering-roadshow/registration-desk.jpg", alt: "The registration desk with branded standees", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/shields.jpg", alt: "Commemorative shields lined up on a table", w: 1800, h: 1200 }],
      },
      {
        title: "The talks",
        text: "Speakers used the podium, the floor and the big screen to show where Pakistan's networks stand and where they could go next.",
        points: ["Podium, screen and sound", "Talks and presentations"],
        photos: [{ src: "/images/work/peering-roadshow/speaker-podium-01.jpg", alt: "A speaker at the podium beside the event backdrop", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/screen-presentation.jpg", alt: "A speaker points out a chart on the screen", w: 1800, h: 1200 }],
      },
      {
        title: "The conversation",
        text: "A panel took the stage, and the audience joined in with questions from the floor.",
        points: ["Panel discussion", "Questions from the audience"],
        photos: [{ src: "/images/work/peering-roadshow/panel-front.jpg", alt: "Four panellists on stage in front of the backdrop", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/audience-question.jpg", alt: "A guest asks a question from the floor", w: 1800, h: 1200 }],
      },
    ],
    galleryHead: { label: "From the event", title: "More from", em: "the day." },
    gallery: [{ src: "/images/work/peering-roadshow/group-photo.jpg", alt: "Speakers, guests and organisers together in the hall", w: 2400, h: 896 }, { src: "/images/work/peering-roadshow/hall-wide-03.jpg", alt: "The hall seen from the back during a talk", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/audience-01.jpg", alt: "Guests listening in the front row", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/speaker-03.jpg", alt: "A speaker in front of the event backdrop", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/speaker-02.jpg", alt: "A speaker presents the way forward", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/hall-wide-02.jpg", alt: "A talk seen from the side of the hall", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/speaker-01.jpg", alt: "A speaker on stage with a microphone", w: 1800, h: 1200 }, { src: "/images/work/peering-roadshow/branded-bottle.jpg", alt: "A branded bottle beside flowers", w: 1200, h: 1800 }, { src: "/images/work/peering-roadshow/panel-side.jpg", alt: "The panel seen from the side of the stage", w: 1800, h: 1200 }],
  },
  {
    // Facts: the event's own standee; client from Imran. ICANN's UA Day schedule lists a different venue, but the photos and standee show NIC. Nobody pictured is named.
    // TODO: the 3-minute event film, once it is on YouTube.
    slug: "universal-acceptance-day-2025",
    disciplines: ["A", "C", "D", "F"],
    category: "Event",
    code: "RF / 015",
    client: "Path Finder Solutions",
    title: "An internet for everyone.",
    name: "Universal Acceptance Day 2025",
    summary: "A UA Day event on making the internet work for everyone, persons with disabilities included. We managed it from start to finish.",
    body: [
      "Universal Acceptance means that every valid domain name and email address works in every application, whatever its script or length. UA Day is marked around the world each year to move that forward.",
      "The Islamabad event, \"Connecting the Dots: UA and Accessibility for Persons with Disabilities\", took place at the National Incubation Center on 26 March 2025. Some speakers were in the hall and others joined on screen, with sign language on stage throughout the sessions.",
      "Redon Films handled the event from start to finish: management, branding, stage, audio-visual and coverage.",
    ],
    tags: ["Event management", "Branding", "Audio-visual", "Photography", "Accessibility"],
    discipline: "Event management & coverage",
    image: "/images/work/ua-day/hero-group-nic-islamabad.jpg",
    imageAlt: "Everyone from the event together outside the National Incubation Center in Islamabad",
    youtubeId: "w5WJqn8lrqo",
    poster: "/images/work/ua-day/audience-wide.jpg",
    facts: [
      { label: "Date", value: "26 March 2025" },
      { label: "Venue", value: "National Incubation Center, Islamabad" },
      { label: "On the branding", value: "Path Finder Solutions, Ministry of IT & Telecom, Internet Society Pakistan Islamabad Chapter, ICANN, UNESCO, National Incubation Center" },
      { label: "Our role", value: "Everything, from event management to coverage" },
    ],
    scopeHead: { label: "Start to finish", title: "How the day", em: "came together.", text: "From the first standee to the last shield, one team ran the event." },
    scope: [
      {
        title: "The setup",
        text: "The stage, the standees and the hall were ready before the first guest arrived.",
        points: ["Event branding", "Stage and hall setup"],
        photos: [{ src: "/images/work/ua-day/stage-setup-before-event.jpg", alt: "The stage with podium, screen and event standee before the event", w: 1600, h: 1067 }],
      },
      {
        title: "The welcome",
        text: "Guests signed in at the registration desk and took their seats in the hall.",
        points: ["Registration", "Guest seating"],
        photos: [{ src: "/images/work/ua-day/registration-desk.jpg", alt: "Guests sign in at the registration desk", w: 1600, h: 900 }, { src: "/images/work/ua-day/audience-guests-sofas.jpg", alt: "Guests seated on sofas at the front of the hall", w: 1600, h: 1067 }],
      },
      {
        title: "The sessions",
        text: "Speakers took the podium in turn, and others spoke from the screen.",
        points: ["Audio-visual desk", "Remote speakers"],
        photos: [{ src: "/images/work/ua-day/stage-wide-speaker-interpreter.jpg", alt: "A speaker at the podium with sign language beside the event standee", w: 1600, h: 1067 }, { src: "/images/work/ua-day/av-desk.jpg", alt: "The audio-visual desk during the sessions", w: 1600, h: 1067 }],
      },
      {
        title: "Made accessible",
        text: "An event about accessibility had to be accessible itself, so speakers were signed from the stage.",
        points: ["Sign language on stage"],
        photos: [{ src: "/images/work/ua-day/sign-language-interpreter.jpg", alt: "Signing on stage beside the event standee", w: 1600, h: 1067 }],
      },
    ],
    galleryHead: { label: "From the event", title: "More from", em: "the day." },
    gallery: [
      { src: "/images/work/ua-day/speaker-at-podium.jpg", alt: "A speaker with a microphone at the podium", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/speaker-with-slides.jpg", alt: "A speaker presents beside his slides", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/video-message-with-interpreter.jpg", alt: "A video message on screen, signed on stage", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/remote-session-with-interpreter.jpg", alt: "A remote session on screen, signed on stage", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/audience-from-stage.jpg", alt: "The audience seen from the stage", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/audience-front-row.jpg", alt: "Guests in the front row", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/hall-from-back.jpg", alt: "The hall seen from the back", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/audience-wide.jpg", alt: "A wide view of the seated audience", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/shield-presentation.jpg", alt: "A commemorative shield is presented", w: 1200, h: 800 },
      { src: "/images/work/ua-day/women-group-with-standees.jpg", alt: "A group photo between the event standees", w: 1600, h: 1067 },
      { src: "/images/work/ua-day/group-indoors.jpg", alt: "A group photo in front of the stage", w: 1600, h: 1067 },
    ],
  },
  {
    // Photos only show what is stated: staff, awards and community visits. No bottling plant pictures were in the folder. The visits date from the clip data. Nobody pictured is named.
    slug: "haidri-beverages",
    disciplines: ["A"],
    category: "Photography",
    code: "RF / 017",
    client: "Haidri Beverages",
    title: "The people behind the Pepsi.",
    name: "Haidri Beverages",
    summary: "Portraits of the people behind Pepsi in Islamabad, along with their awards and their work in the community.",
    body: [
      "Haidri Beverages bottles PepsiCo drinks under franchise, from Islamabad. They asked us to photograph the people who make the company run.",
      "We worked with small groups around the office, on the front steps and in the garden, and kept it relaxed so colleagues look the way they do on a good day. We also photographed the company's PepsiCo quality awards.",
      "The camera then followed their community work with the Khadija Foundation, on visits to schools and local communities.",
    ],
    tags: ["Corporate photography", "Portraits", "Awards", "Community"],
    discipline: "Corporate photography",
    image: "/images/work/haidri/hero-team-on-steps.jpg",
    imageAlt: "Four colleagues talk on the front steps of the office",
    facts: [
      { label: "Location", value: "Islamabad and community visits" },
      { label: "Our role", value: "Photography" },
    ],
    scopeHead: { label: "The shoot", title: "People", em: "first.", text: "Teams, portraits, awards, industry and community work." },
    scope: [
      {
        title: "The teams",
        text: "Group pictures outdoors, in natural light.",
        photos: [{ src: "/images/work/haidri/team-portrait-garden.jpg", alt: "Five colleagues in front of a green wall", w: 1600, h: 900 }, { src: "/images/work/haidri/team-talking-on-steps.jpg", alt: "Four colleagues laugh together on the steps", w: 1600, h: 900 }],
      },
      {
        title: "The workday",
        text: "Conversations in the lounge, the meeting room and the lobby.",
        photos: [{ src: "/images/work/haidri/meeting-room-conversation.jpg", alt: "Three colleagues talk in a meeting room", w: 1600, h: 900 }, { src: "/images/work/haidri/colleagues-with-phones.jpg", alt: "Two colleagues look at a phone together", w: 1600, h: 900 }],
      },
      {
        title: "The portraits",
        text: "Individual portraits around the grounds.",
        photos: [{ src: "/images/work/haidri/portrait-1.jpg", alt: "Portrait of a man in a checked shirt", w: 1000, h: 1778 }, { src: "/images/work/haidri/portrait-2.jpg", alt: "Portrait of a woman in a black blazer", w: 1000, h: 1778 }, { src: "/images/work/haidri/portrait-3.jpg", alt: "Portrait of a man in a striped shirt with folded arms", w: 1000, h: 1778 }],
      },
      {
        title: "The awards",
        text: "PepsiCo recognised the plant for quality, and we photographed the trophies.",
        photos: [{ src: "/images/work/haidri/award-plant-of-the-year.jpg", alt: "The Plant of the Year trophy", w: 1600, h: 900 }, { src: "/images/work/haidri/award-caleb-bradham-gold.jpg", alt: "The Caleb Bradham Gold Award for quality excellence, 2021", w: 1600, h: 900 }],
      },
      {
        title: "SW Sugar Mills",
        text: "We also photographed SW Sugar Mills, from the lighting of the furnace to the people at work.",
        photos: [{ src: "/images/work/haidri/sw-torch.jpg", alt: "Two men hold a burning torch at SW Sugar Mills", w: 1600, h: 900 }, { src: "/images/work/haidri/sw-feeding-furnace.jpg", alt: "A worker in a hard hat reaches up to the furnace at SW Sugar Mills", w: 1600, h: 900 }, { src: "/images/work/haidri/sw-boiler-lighting-wide.jpg", alt: "A torch is carried to the furnace at SW Sugar Mills", w: 1600, h: 900 }, { src: "/images/work/haidri/sw-worker-portrait.jpg", alt: "Portrait of a worker in a yellow hard hat at SW Sugar Mills", w: 1600, h: 900 }],
      },
      {
        title: "The community",
        text: "Visits with the Khadija Foundation, which works to raise awareness of hepatitis B.",
        photos: [{ src: "/images/work/haidri/community-school-painting.jpg", alt: "Children paint with visitors in a school yard", w: 1600, h: 900 }, { src: "/images/work/haidri/community-gift-bags-team.jpg", alt: "Three men stand behind a row of Pepsi gift bags", w: 1600, h: 1067 }],
      },
    ],
    galleryHead: { label: "From the shoot", title: "More from", em: "the team." },
    gallery: [
      { src: "/images/work/haidri/team-on-lawn.jpg", alt: "Five colleagues on the lawn", w: 1600, h: 900 },
      { src: "/images/work/haidri/lounge-conversation.jpg", alt: "Three colleagues talk on a sofa", w: 1600, h: 900 },
      { src: "/images/work/haidri/team-smiling.jpg", alt: "Five colleagues smile with their arms around each other", w: 1600, h: 900 },
      { src: "/images/work/haidri/colleagues-talking.jpg", alt: "Four colleagues talk under a tree", w: 1600, h: 900 },
      { src: "/images/work/haidri/team-garden-conversation.jpg", alt: "Colleagues in conversation in the garden", w: 1600, h: 900 },
      { src: "/images/work/haidri/team-in-lobby.jpg", alt: "Five colleagues in the lobby", w: 1600, h: 900 },
      { src: "/images/work/haidri/team-in-garden.jpg", alt: "Four colleagues in the garden", w: 1600, h: 900 },
      { src: "/images/work/haidri/team-seated-entrance.jpg", alt: "Colleagues seated at the entrance", w: 1600, h: 900 },
      { src: "/images/work/haidri/community-gathering-wide.jpg", alt: "A community gathering in front of a painted mosque", w: 1600, h: 900 },
      { src: "/images/work/haidri/community-school-assembly.jpg", alt: "A speaker addresses a school assembly, seen from behind the pupils", w: 1600, h: 900 },
    ],
  },
  {
    // Dates and city are from the printed standees. Venue and role confirmed by Imran. Films are waiting for YouTube links.
    slug: "ix-technical-workshop",
    disciplines: ["F"],
    category: "Event",
    code: "RF / 018",
    client: "Internet Society · PTA · PITB",
    title: "Keeping the internet close to home.",
    name: "IX Technical Workshop & RPKI",
    summary: "Three days in Lahore for the engineers behind Pakistan's internet, with a technical workshop on internet exchanges and a session on routing security.",
    body: [
      "An internet exchange is where networks meet and pass traffic to each other directly, so local data can stay local. From 14 to 16 April 2025, network engineers came together at the Punjab Information Technology Board in Lahore to work on how these exchanges are built and run.",
      "On 16 April the programme moved to an auditorium for a session on Resource Public Key Infrastructure, or RPKI. It lets a network prove which internet addresses it is allowed to announce, which helps stop traffic from being misdirected.",
      "Both events were held by the Internet Society, the Pakistan Telecommunication Authority and the Punjab Information Technology Board, with APNIC and PKIX. Redon Films managed the events.",
    ],
    tags: ["Workshop", "Internet exchange", "Routing security", "Lahore"],
    discipline: "Event",
    image: "/images/work/ix-workshop/hero-workshop-wide.jpg",
    imageAlt: "A trainer speaks to engineers around a long table of laptops",
    youtubeId: "gQbUZz6FAXQ",
    poster: "/images/work/ix-workshop/session-wide.jpg",
    filmTitle: "IX Technical Workshop",
    moreFilms: [{ title: "RPKI in Pakistan", youtubeId: "r5wmD8Pzcek", poster: "/images/work/ix-workshop/rpki-hero-stage-wide.jpg" }],
    facts: [
      { label: "Date", value: "14 to 16 April 2025" },
      { label: "Venue", value: "Punjab Information Technology Board, Lahore" },
      { label: "Partners", value: "Internet Society, PTA, PITB, APNIC, PKIX" },
      { label: "Our role", value: "Event management" },
    ],
    scopeHead: { label: "The programme", title: "Two events,", em: "one week.", text: "Hands-on work around the table, then a session in the auditorium." },
    scope: [
      {
        title: "The IX workshop",
        text: "Engineers worked through internet exchanges and peering on their own laptops, with a trainer in the room.",
        photos: [{ src: "/images/work/ix-workshop/trainer-and-table.jpg", alt: "A trainer stands at the head of a table of participants", w: 1600, h: 1067 }, { src: "/images/work/ix-workshop/hands-on-table.jpg", alt: "Participants work on laptops along both sides of the table", w: 1600, h: 1067 }],
      },
      {
        title: "RPKI in Pakistan",
        text: "Talks on routing security, with questions from the floor.",
        photos: [{ src: "/images/work/ix-workshop/rpki-auditorium-wide.jpg", alt: "The auditorium during the RPKI session", w: 1600, h: 1067 }, { src: "/images/work/ix-workshop/rpki-audience-question.jpg", alt: "A participant asks a question with a microphone", w: 1600, h: 1067 }],
      },
      {
        title: "The branding",
        text: "Both events had their own standees, with printed bags for the guests.",
        photos: [{ src: "/images/work/ix-workshop/standee.jpg", alt: "The IX Technical Workshop standee, 14 to 16 April 2025, Lahore", w: 1600, h: 2400 }, { src: "/images/work/ix-workshop/gift-bag.jpg", alt: "A white gift bag with the Internet Society and APNIC logos", w: 1600, h: 2400 }],
      },
      {
        title: "The thanks",
        text: "Shields were presented at both events.",
        photos: [{ src: "/images/work/ix-workshop/shield-presentation.jpg", alt: "A shield is presented at the IX workshop", w: 1600, h: 1067 }, { src: "/images/work/ix-workshop/rpki-shield-presentation.jpg", alt: "A shield is presented on the auditorium stage", w: 1600, h: 1067 }],
      },
    ],
    results: [
      { value: "3", label: "Days" },
      { value: "2", label: "Events" },
      { value: "5", label: "Partner organisations" },
    ],
    galleryHead: { label: "From Lahore", title: "More from", em: "the week." },
    gallery: [
      { src: "/images/work/ix-workshop/group-photo-all.jpg", alt: "Everyone from the IX workshop in one group picture", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/rpki-hero-stage-wide.jpg", alt: "The auditorium stage before the RPKI session, with partner logos on screen", w: 1600, h: 900 },
      { src: "/images/work/ix-workshop/session-wide.jpg", alt: "A slide on internet peering during a session", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/lab-presentation.jpg", alt: "A presentation at the screen", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/rpki-auditorium-speaker.jpg", alt: "A speaker faces the auditorium", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/rpki-audience.jpg", alt: "The audience in the auditorium", w: 1600, h: 900 },
      { src: "/images/work/ix-workshop/participants-listening.jpg", alt: "Participants listen around the table", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/room-wide-day3.jpg", alt: "The workshop room seen from the end of the table", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/gift-bags-row.jpg", alt: "Rows of gift bags ready for guests", w: 1600, h: 1067 },
      { src: "/images/work/ix-workshop/dinner-badshahi-mosque.jpg", alt: "Dinner in the evening, with the Badshahi Mosque behind", w: 1600, h: 900 },
    ],
  },
  {
    // Film title and supporter are from the title card. Programme facts are from page.org.pk/bat-for-a-chance. Players look under 18: no names, no school name, no close portraits. Film is waiting for a YouTube link.
    slug: "bat-for-a-chance",
    disciplines: ["A"],
    category: "Documentary",
    code: "RF / 019",
    client: "Pakistan Alliance for Girls Education",
    title: "Empowering girls through cricket.",
    name: "Bat for a Chance",
    summary: "A short film for PAGE about Achieve, a life skills programme that put a cricket bat in the hands of girls in Islamabad.",
    body: [
      "Achieve is a life skills programme for adolescent girls, run by PAGE and King's Trust International. Bat for a Chance added cricket to it, with a three-month pilot for 50 girls at two schools in Islamabad.",
      "Women coaches taught the game, led by Nida Dar, former captain of the Pakistan women's cricket team. The sessions around it covered teamwork, resilience, leadership and confidence. The pilot ended with a six-a-side tournament between the schools.",
      "Our film, \"Achieve: Empowering Girls Through Cricket\", is about the girls and the coaches who took part. We photographed the day as well.",
    ],
    tags: ["Short film", "Girls' education", "Cricket", "Photography"],
    discipline: "Documentary",
    image: "/images/work/bat-chance/hero-coach-and-team.jpg",
    imageAlt: "A coach with a bat talks to a line of girls in pink and green tracksuits",
    youtubeId: "u43gHEzVxsY",
    poster: "/images/work/bat-chance/match-with-crowd.jpg",
    link: { label: "Read about the programme on PAGE", href: "https://page.org.pk/bat-for-a-chance/" },
    facts: [
      { label: "Programme", value: "Achieve" },
      { label: "Partner", value: "King's Trust International" },
      { label: "Funding partner", value: "Bat for a Chance" },
      { label: "Our role", value: "Film and photography" },
    ],
    scopeHead: { label: "The shoot", title: "A day", em: "on the pitch.", text: "From the welcome to the match." },
    scope: [
      {
        title: "The welcome",
        text: "The players lined up to greet their coaches.",
        photos: [{ src: "/images/work/bat-chance/welcome-walk.jpg", alt: "Coaches walk in between two lines of clapping players", w: 1600, h: 900 }, { src: "/images/work/bat-chance/handshakes.jpg", alt: "A coach shakes hands along the line of players", w: 1600, h: 900 }],
      },
      {
        title: "The coaching",
        text: "Grip, stance and shots, shown first and then tried.",
        photos: [{ src: "/images/work/bat-chance/coach-shows-shot.jpg", alt: "A coach demonstrates a shot to the group", w: 1600, h: 900 }, { src: "/images/work/bat-chance/coach-shows-grip.jpg", alt: "A coach shows how to hold the bat", w: 1600, h: 900 }],
      },
      {
        title: "The match",
        text: "Two teams played while the rest of the school watched from the steps.",
        photos: [{ src: "/images/work/bat-chance/batting-2.jpg", alt: "A player in pink swings at the ball", w: 1600, h: 900 }, { src: "/images/work/bat-chance/bowling-2.jpg", alt: "A bowler in mid delivery with the school watching", w: 1600, h: 900 }],
      },
      {
        title: "The film",
        text: "The opening title of the finished film.",
        photos: [{ src: "/images/work/bat-chance/film-title-card.jpg", alt: "The film title card, Achieve, Empowering Girls Through Cricket", w: 1600, h: 900 }],
      },
    ],
    results: [
      { value: "50", label: "Girls in the pilot" },
      { value: "2", label: "Schools in Islamabad" },
      { value: "3", label: "Months" },
    ],
    galleryHead: { label: "From the shoot", title: "More from", em: "the pitch." },
    gallery: [
      { src: "/images/work/bat-chance/group-photo-all.jpg", alt: "Players and coaches in one group picture", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/match-with-crowd.jpg", alt: "The match with pupils watching from the steps", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/batting-1.jpg", alt: "A player hits the ball", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/bowling-1.jpg", alt: "A bowler in green runs in", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/coaching-circle-wide.jpg", alt: "Players gather around the coaches", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/coach-from-behind-team.jpg", alt: "The coach seen over the heads of the players", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/team-talk.jpg", alt: "A team talk, seen from behind", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/stumps-detail.jpg", alt: "Three stumps in focus with players behind", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/batter-walking-in.jpg", alt: "A batter walks in to the crease", w: 1600, h: 900 },
      { src: "/images/work/bat-chance/coach-with-ball.jpg", alt: "A coach demonstrates with the ball", w: 1600, h: 900 },
    ],
  },
  {
    // Everything here is read from the photos: the screen, the cake and the map wall. The year follows from "79 Years" (1947 + 79) and the photo files. The role is not confirmed yet, so it is left out.
    slug: "usf-independence-day",
    disciplines: ["F", "A"],
    category: "Event",
    code: "RF / 020",
    client: "Universal Service Fund",
    title: "79 years. One connected future.",
    name: "USF 14 August Celebration",
    summary: "Independence Day at the Universal Service Fund, with a stage, a cake and a map of Pakistan that the guests helped to colour in.",
    body: [
      "The Universal Service Fund marked Pakistan's Independence Day in August 2026 with the 79th Azadi Digital Celebration, held with the Ministry of IT and Telecom.",
      "The office was dressed in green and white, with balloons, hanging 79 tags and cut-out signs. Speakers took the podium beside a screen in the day's own artwork, under the hashtag #DigitalAzadPakistan.",
      "Then the guests made their mark. On a large map of Pakistan, people left finger and hand prints in coloured paint.",
    ],
    quote: "79 Years. One Nation. A Connected Future.",
    tags: ["Independence Day", "Event", "Film", "#DigitalAzadPakistan"],
    discipline: "Event",
    image: "/images/work/usf-azadi/hero-team-cake.jpg",
    imageAlt: "A group with Pakistan flags stands behind an Independence Day cake",
    youtubeId: "YF4my13xHKY",
    poster: "/images/work/usf-azadi/stage-and-guests.jpg",
    facts: [
      { label: "Date", value: "August 2026" },
      { label: "Occasion", value: "79th Azadi Digital Celebration" },
      { label: "With", value: "Ministry of IT & Telecom" },
    ],
    scopeHead: { label: "The day", title: "Green, white", em: "and digital.", text: "The map and the cake." },
    scope: [
      {
        title: "The map",
        text: "Guests added their own prints in paint to a map of Pakistan.",
        photos: [{ src: "/images/work/usf-azadi/map-guest.jpg", alt: "A guest presses a painted finger on a map of Pakistan", w: 1600, h: 1064 }, { src: "/images/work/usf-azadi/map-handprint.jpg", alt: "A guest leaves a handprint on the map while others watch", w: 1600, h: 1064 }],
      },
      {
        title: "The cake",
        text: "A 79th Independence cake, with the country's landmarks standing behind it.",
        photos: [{ src: "/images/work/usf-azadi/independence-cake.jpg", alt: "A white and green cake that reads 79th Independence, with a cut-out skyline of Pakistani landmarks", w: 1600, h: 1064 }],
      },
    ],
  },
  {
    // Facts: the UNOPS story and film. UNOPS credits no photographer or film crew, and Redon's exact role is still to come from Imran. Nobody pictured is named.
    slug: "unops-pakistan-floods",
    disciplines: ["A"],
    category: "Documentary",
    code: "RF / 012",
    client: "UNOPS",
    title: "When the water stayed.",
    name: "Pakistan Floods",
    summary: "The families of Sindh after the 2022 floods, living in tents beside the water that took their homes, and the relief that reached them.",
    body: [
      "In 2022, floods covered a third of Pakistan. More than 1,700 people lost their lives and 33 million were affected. In Sindh, whole villages moved to the embankments and waited for the water to go down.",
      "The film and photographs tell that story through the people who lived it: a grandfather who left his house at dawn with the water five feet deep, a mother raising her children in a tent, and children whose schools had closed.",
      "With World Bank funding of over $7 million, UNOPS set out to procure 3 million mosquito nets and 1 million tents, working in partnership with the Sindh government.",
    ],
    tags: ["Documentary film", "Humanitarian story", "Sindh", "UNOPS"],
    discipline: "Film & photo story",
    image: "/images/work/unops-floods/canal-tents-wide.jpg",
    imageAlt: "Tents line the bank of a flooded canal in Sindh",
    youtubeId: "lFp7lpJm6os",
    poster: "/images/work/unops-floods/film-flooded-road-aerial.jpg",
    link: { label: "Read the story on unops.org", href: "https://www.unops.org/news-and-stories/stories/a-difficult-lesson-from-the-pakistan-floods" },
    facts: [
      { label: "Floods", value: "2022" },
      { label: "Location", value: "Shahdadkot, Sindh" },
      { label: "Funded by", value: "World Bank" },
      { label: "Partner", value: "Government of Sindh" },
    ],
    scopeHead: { label: "The story", title: "Life beside", em: "the water.", text: "What the floods left behind, and how families carried on." },
    scope: [
      {
        title: "The water",
        text: "Months after the rain, fields and roads were still under water. In August 2022, rainfall in Sindh was more than 726% above average.",
        photos: [{ src: "/images/work/unops-floods/man-green-cardigan-water.jpg", alt: "A man in a green cardigan sits beside floodwater that reaches the horizon", w: 1600, h: 1068 }],
      },
      {
        title: "The camps",
        text: "Families set up home on the only dry ground left, the raised banks of the canals.",
        photos: [{ src: "/images/work/unops-floods/tents-on-embankment.jpg", alt: "Tents on a raised canal bank above the water", w: 1600, h: 1068 }, { src: "/images/work/unops-floods/woman-camp-bed.jpg", alt: "A woman works at a rope bed outside the tents", w: 1600, h: 1068 }],
      },
      {
        title: "The children",
        text: "The floods washed away 27,000 schools. For many children, lessons gave way to daily chores.",
        photos: [{ src: "/images/work/unops-floods/girls-at-camp.jpg", alt: "Girls stand together at the camp, one holding a baby", w: 1600, h: 1068 }, { src: "/images/work/unops-floods/boy-carrying-water.jpg", alt: "A boy carries a large water container past the canal", w: 1600, h: 1068 }],
      },
    ],
    results: [
      { value: "33M", label: "People affected by the 2022 floods" },
      { value: "27,000", label: "Tents delivered when UNOPS published" },
      { value: "2.2M", label: "Mosquito nets delivered when UNOPS published" },
    ],
    galleryHead: { label: "From the field", title: "More from", em: "Sindh." },
    gallery: [
      { src: "/images/work/unops-floods/person-in-water.jpg", alt: "A person bends down in shallow floodwater", w: 1600, h: 1068 },
      { src: "/images/work/unops-floods/woman-washing-pots.jpg", alt: "A woman washes pots outdoors with children beside her", w: 1600, h: 1068 },
      { src: "/images/work/unops-floods/film-man-at-floodwater.jpg", alt: "A man looks out over the flooded land", w: 1600, h: 900 },
      { src: "/images/work/unops-floods/children-in-shelter.jpg", alt: "Three children sit inside a reed shelter", w: 1600, h: 1068 },
      { src: "/images/work/unops-floods/boy-by-floodwater.jpg", alt: "A boy in white stands by a tree at the edge of the floodwater", w: 1600, h: 900 },
    ],
  },
  {
    // Facts: the UNOPS story (26 April 2022) and film. Redon's exact role is still to come from Imran. Nobody pictured is named.
    slug: "unops-female-police",
    disciplines: ["A"],
    category: "Documentary",
    code: "RF / 013",
    client: "UNOPS",
    title: "Room to serve.",
    name: "Women in Policing",
    summary: "The women training to join Pakistan's police, and the new dormitories that make it easier for them to stay.",
    body: [
      "When UNOPS published this story in 2022, women made up less than 2% of Pakistan's police. Social norms were the main reason, but poor facilities at training colleges also kept recruits away.",
      "The film and photographs follow trainees through drill, class and dormitory life at colleges in Sheikhupura and Shahdadpur, almost 1,000 kilometres apart.",
      "UNOPS set out to build four new women's dormitories at three colleges in Punjab and Sindh. The recruits helped shape the design, which added a family daycare area, study rooms and laundry rooms.",
    ],
    tags: ["Documentary film", "Gender equality", "Rule of law", "UNOPS"],
    discipline: "Film & photo story",
    image: "/images/work/unops-police/hero-drill.jpg",
    imageAlt: "Women police trainees in berets during drill on the parade ground",
    youtubeId: "mZw8tTSUVD4",
    poster: "/images/work/unops-police/film-parade-salute.jpg",
    link: { label: "Read the story on unops.org", href: "https://www.unops.org/news-and-stories/stories/breaking-down-barriers-for-female-police-officers" },
    facts: [
      { label: "Published", value: "26 April 2022" },
      { label: "Location", value: "Sheikhupura, Punjab and Shahdadpur, Sindh" },
      { label: "Funded by", value: "U.S. Department of State, INL" },
      { label: "Programme", value: "Infrastructure for the Enhancement of Gender Equality and Rule of Law" },
    ],
    scopeHead: { label: "The story", title: "From drill", em: "to dormitory.", text: "A day with the recruits, and the building made for them." },
    scope: [
      {
        title: "The training",
        text: "Recruits run, march and learn the tools of the job, from the parade ground to the speed camera.",
        photos: [{ src: "/images/work/unops-police/trainees-running.jpg", alt: "Women trainees run together under the trees", w: 1600, h: 800 }, { src: "/images/work/unops-police/speed-camera-training.jpg", alt: "Trainees learn to use a speed camera on a tripod", w: 1600, h: 1067 }],
      },
      {
        title: "The barrier",
        text: "Trainees spoke openly about crowded rooms, extreme heat and poor washrooms.",
        photos: [{ src: "/images/work/unops-police/trainees-berets.jpg", alt: "Trainees put on their berets in a shared dormitory", w: 1600, h: 1067 }],
      },
      {
        title: "The new building",
        text: "The Sheikhupura college was first in line. The new facility is built for the region's heat and to withstand earthquakes.",
        photos: [{ src: "/images/work/unops-police/trainees-new-building-visit.jpg", alt: "Trainees are shown around the new building", w: 1600, h: 1067 }, { src: "/images/work/unops-police/new-building-corridor.jpg", alt: "A worker in a hard hat walks through the new building", w: 1600, h: 1067 }],
      },
    ],
    results: [
      { value: "4", label: "New women's dormitories planned" },
      { value: "3", label: "Training colleges in Punjab and Sindh" },
      { value: "$3M", label: "Project budget" },
    ],
    galleryHead: { label: "From the colleges", title: "More from", em: "the parade ground." },
    gallery: [
      { src: "/images/work/unops-police/header-trainees-focus-front.jpg", alt: "A trainee in a black beret and mask looks ahead during drill", w: 2400, h: 1167 },
      { src: "/images/work/unops-police/header-marching-1.jpg", alt: "Trainees march in step", w: 1600, h: 900 },
      { src: "/images/work/unops-police/film-group-line-up.jpg", alt: "A row of trainees in uniform", w: 1200, h: 675 },
      { src: "/images/work/unops-police/film-trainees-walking-campus.jpg", alt: "Trainees walk across the campus carrying folders", w: 1400, h: 788 },
      { src: "/images/work/unops-police/film-driving-training.jpg", alt: "A trainee at the wheel during a driving lesson", w: 1400, h: 788 },
      { src: "/images/work/unops-police/old-dormitory.jpg", alt: "Trainees get ready in a shared dormitory", w: 900, h: 900 },
    ],
  },
  {
    // Facts: the event's shields and backdrop, and ProPakistani's report of 17 December 2021. PTA as partner is from Imran. Nobody pictured is named.
    // TODO: Redon's exact role, and the 5-minute event film once it is on YouTube.
    slug: "werise",
    disciplines: ["F"],
    category: "Event",
    code: "RF / 016",
    client: "Internet Society · Pakistan Telecommunication Authority",
    title: "Digital power, in women's hands.",
    name: "WeRISE",
    summary: "A day in Islamabad about the digital empowerment of women in Pakistan, with two panels, a keynote and a training for young women starting careers in technology.",
    body: [
      "WeRISE brought women from government, industry, start-ups and academia together at the Ramada Hotel in Islamabad on 11 December 2021. The subject was the gap between men and women online, and what it takes to close it.",
      "One panel looked at the role of women in Pakistan's digital transformation, the other at workplaces that support them. The keynote came from the GSMA, whose figures put Pakistan's gender gap in mobile internet use at 43% at the time.",
      "Alongside the main programme, a training called \"Empowering Young Girls To Lead Successful ICT Careers\" ran for 30 trainees. Redon Films managed the event.",
    ],
    quote: "Digital Empowerment of Women in Pakistan.",
    tags: ["Women in technology", "Conference", "Panels", "Training"],
    discipline: "Event",
    image: "/images/work/werise/hero-panel-stage-wide.jpg",
    imageAlt: "Five women on a panel under the WeRISE backdrop",
    youtubeId: "Dm0WnFOSLLM",
    poster: "/images/work/werise/audience-wide.jpg",
    link: { label: "Read the report on ProPakistani", href: "https://propakistani.pk/2021/12/17/isoc-organizes-werise-to-emphasize-the-big-gender-gap-in-mobile-internet-usage/" },
    facts: [
      { label: "Date", value: "11 December 2021" },
      { label: "Venue", value: "Ramada Hotel, Islamabad" },
      { label: "Partners", value: "Internet Society, Internet Society Pakistan Islamabad Chapter, PTA" },
      { label: "Our role", value: "Event management" },
    ],
    scopeHead: { label: "The day", title: "One day,", em: "two rooms.", text: "Panels and speeches in the hall, with a training alongside." },
    scope: [
      {
        title: "The stage",
        text: "The WeRISE identity ran from the backdrop to the media wall at the back of the hall.",
        photos: [{ src: "/images/work/werise/stage-set-before-event.jpg", alt: "The stage and WeRISE backdrop before the event", w: 1600, h: 1068 }, { src: "/images/work/werise/media-wall-and-tables.jpg", alt: "Guests at round tables in front of the WeRISE media wall", w: 1600, h: 1067 }],
      },
      {
        title: "The arrival",
        text: "Signs in the lobby pointed the way, and guests picked up their passes at the registration desk.",
        photos: [{ src: "/images/work/werise/registration-desk.jpg", alt: "The registration desk with lanyards and passes laid out", w: 1600, h: 1068 }, { src: "/images/work/werise/signage-lobby.jpg", alt: "WeRISE signs in the hotel lobby", w: 1600, h: 1068 }],
      },
      {
        title: "The panels",
        text: "Two panels of women leaders spoke about work, skills and access.",
        photos: [{ src: "/images/work/werise/panel-one-angle.jpg", alt: "The first panel in discussion on stage", w: 1600, h: 1067 }, { src: "/images/work/werise/panel-two.jpg", alt: "The second panel in discussion on stage", w: 1600, h: 1067 }],
      },
      {
        title: "The training",
        text: "Thirty trainees took part in a session on building careers in information and communication technology.",
        photos: [{ src: "/images/work/werise/training-room-wide.jpg", alt: "The training room seen from the back", w: 1600, h: 1068 }, { src: "/images/work/werise/trainer-speaking.jpg", alt: "A trainer speaks during the session", w: 1600, h: 1067 }],
      },
    ],
    results: [
      { value: "2", label: "Panel discussions" },
      { value: "30", label: "Trainees" },
      { value: "1", label: "Keynote, from the GSMA" },
    ],
    galleryHead: { label: "From the event", title: "More from", em: "the day." },
    gallery: [
      { src: "/images/work/werise/speaker-at-podium-stage.jpg", alt: "A speaker at the podium beside the WeRISE backdrop", w: 1600, h: 1067 },
      { src: "/images/work/werise/speaker-at-podium-1.jpg", alt: "A speaker at the podium", w: 1600, h: 1067 },
      { src: "/images/work/werise/audience-wide.jpg", alt: "Guests seated across the hall", w: 1600, h: 1068 },
      { src: "/images/work/werise/audience-comment.jpg", alt: "A guest speaks from the floor", w: 1600, h: 1067 },
      { src: "/images/work/werise/audience-smiling.jpg", alt: "A guest smiles at one of the tables", w: 1600, h: 1067 },
      { src: "/images/work/werise/shields-close.jpg", alt: "Glass shields for the speakers in their boxes", w: 1600, h: 1067 },
      { src: "/images/work/werise/shield-presentation.jpg", alt: "A shield is presented on stage", w: 1600, h: 1067 },
      { src: "/images/work/werise/panel-one-group.jpg", alt: "The first panel together on stage", w: 1600, h: 1067 },
      { src: "/images/work/werise/panel-two-group.jpg", alt: "The second panel together on stage", w: 1600, h: 1067 },
      { src: "/images/work/werise/group-on-stage.jpg", alt: "A group photo on stage at the close", w: 1600, h: 1067 },
    ],
  },
  {
    // Facts: our old project page, the film's own credits, and MIUSA's page on the exchange (miusa.org/event/pakistanexchange). Nobody pictured is named or described by role.
    slug: "disability-policy-exchange",
    disciplines: ["A"],
    category: "Documentary",
    code: "RF / 014",
    client: "U.S. Embassy",
    title: "A different view of possibility.",
    name: "Disability Policy Exchange",
    summary: "Leaders and policy-makers from Pakistan went to the United States to see what access looks like in practice. We documented the journey.",
    body: [
      "The Pakistan U.S. Disability Policy Professional Exchange Program brought together parliamentarians, civil society representatives and persons with disabilities. Over two weeks in April 2017 they met disability rights leaders in Oregon and California and saw how accessibility, independent living and inclusive education work day to day.",
      "Redon Films documented the exchange in a 21-minute film and in photographs. The film was also presented on Pakistan Television.",
      "The exchange was run by Mobility International USA (MIUSA) with the Special Talent Exchange Program (STEP) in Pakistan, and funded by the U.S. Embassy in Islamabad.",
    ],
    quote: "A record of exchange, lived experience and a shared commitment to inclusion.",
    tags: ["Documentary film", "Programme documentation", "Photography", "Inclusion"],
    discipline: "Documentary film & photography",
    image: "/images/work/disability-exchange/hero-oregon-coast-group.jpg",
    imageAlt: "The exchange group together on the Oregon coast",
    // TODO: the 21-minute film. Imran wants only videos from youtube.com/redonfilms and it is not there yet (old copy: _1i_7d9a9ws).
    poster: "/images/work/disability-exchange/golden-gate-group.jpg",
    link: { label: "About the exchange on miusa.org", href: "https://www.miusa.org/event/pakistanexchange/" },
    facts: [
      { label: "Date", value: "April 2017" },
      { label: "Location", value: "Oregon and California, USA" },
      { label: "Partners", value: "MIUSA and STEP" },
      { label: "Directed by", value: "Imran Karim Khattak" },
    ],
    scopeHead: { label: "The journey", title: "Two weeks", em: "on the road.", text: "From the bus stop to the classroom, with the camera alongside." },
    scope: [
      {
        title: "Getting around",
        text: "Everyday transport was part of the lesson, from buses with ramps to parking that leaves room.",
        photos: [{ src: "/images/work/disability-exchange/boarding-accessible-bus.jpg", alt: "The group boards a bus over a ramp in Eugene", w: 1600, h: 1067 }, { src: "/images/work/disability-exchange/bus-group.jpg", alt: "The group beside a bus with its ramp lowered", w: 1600, h: 1067 }],
      },
      {
        title: "On the move",
        text: "The group tried adaptive cycles and spent time in the gym.",
        photos: [{ src: "/images/work/disability-exchange/adaptive-cycling-recumbent.jpg", alt: "Riding a blue recumbent tricycle", w: 1600, h: 1067 }, { src: "/images/work/disability-exchange/adaptive-cycling-handcycle.jpg", alt: "A rider in a helmet on an adaptive cycle", w: 1600, h: 1067 }],
      },
      {
        title: "In the room",
        text: "Workshops, talks and small group discussions ran throughout the exchange.",
        photos: [{ src: "/images/work/disability-exchange/participant-presenting-drawing.jpg", alt: "A speaker with a microphone holds up a drawing to the room", w: 1600, h: 1067 }, { src: "/images/work/disability-exchange/small-group-discussion.jpg", alt: "A small group in discussion", w: 1600, h: 1067 }],
      },
      {
        title: "In the community",
        text: "Visits included a school and The Arc in Lane County.",
        photos: [{ src: "/images/work/disability-exchange/bertha-holt-school-group.jpg", alt: "The group outside Bertha Holt Elementary school", w: 1600, h: 1067 }, { src: "/images/work/disability-exchange/the-arc-lane-county-group.jpg", alt: "The group outside The Arc, Lane County", w: 1600, h: 1067 }],
      },
    ],
    results: [
      { value: "10", label: "Leaders and policy-makers from Pakistan" },
      { value: "2", label: "Weeks in the United States" },
      { value: "21", label: "Minute documentary" },
    ],
    galleryHead: { label: "From the road", title: "More from", em: "the exchange." },
    gallery: [
      { src: "/images/work/disability-exchange/adaptive-cycling-path.jpg", alt: "On a path with adaptive cycles", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/gesturing-in-hall.jpg", alt: "A woman in blue gestures to the room in a full hall", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/gym-circle-session.jpg", alt: "A session in a circle on the gym floor", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/accessible-gym.jpg", alt: "A demonstration of gym equipment", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/classroom-sign-language-chart.jpg", alt: "A conversation in a classroom with sign language charts on the wall", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/participant-addressing-group.jpg", alt: "A speaker addresses the group", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/conversation-in-lobby.jpg", alt: "Two people in conversation in a lobby", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/photographer-in-wheelchair.jpg", alt: "A photographer in a wheelchair takes a picture", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/miusa-shirt-exchange.jpg", alt: "A T-shirt is handed over during a session", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/bus-stop-at-night.jpg", alt: "Waiting at a bus stop at night", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/arriving-accessible-parking.jpg", alt: "The group crosses a car park", w: 1600, h: 1067 },
      { src: "/images/work/disability-exchange/office-group.jpg", alt: "A group photo in an office", w: 1600, h: 1067 },
    ],
  },
  {
    // Landing facts: Emirates media centre and Dawn, July 2018. Passenger figures differ between outlets, so none are given.
    // TODO: golf tournament name, date and venue, from Imran. Nobody pictured is named.
    slug: "emirates",
    disciplines: ["A", "F"],
    category: "Event",
    code: "RF / 009",
    client: "Emirates",
    title: "A first. In every sense.",
    name: "Emirates",
    summary: "On the runway and in the cabin for the first Airbus A380 ever to land in Pakistan, and on the course for Emirates' golf tournament.",
    body: [
      "On 8 July 2018, Emirates flight EK2524 from Dubai touched down at Islamabad International Airport. It was the first time the world's largest passenger aircraft had landed in Pakistan.",
      "Redon Films covered it from both sides of the aircraft door: trackside as it came in, and inside the cabin once it had arrived. We have also covered Emirates' golf tournament.",
    ],
    quote: "An arrival worth remembering.",
    tags: ["Aviation photography", "In-cabin photography", "Sports photography", "Event coverage", "Film"],
    discipline: "Photography & film coverage",
    image: "/images/work/emirates/a380-flags.jpg",
    imageAlt: "Two pilots wave the flags of Pakistan and the UAE from the cockpit windows of an A380",
    youtubeId: "FcRTogr3Vxc",
    facts: [
      { label: "Date", value: "8 July 2018" },
      { label: "Flight", value: "EK2524, Dubai to Islamabad" },
      { label: "Location", value: "Islamabad International Airport" },
      { label: "Our role", value: "Trackside, in-cabin and tournament coverage" },
    ],
    scopeHead: { label: "The day", title: "From runway", em: "to cabin.", text: "The A380 landing, the crew on board and a day on the golf course." },
    scope: [
      {
        title: "Touchdown",
        text: "We were beside the runway when the A380 came in over Islamabad.",
        points: ["Trackside photography and film"],
        photos: [{ src: "/images/work/emirates/touchdown.jpg", alt: "The Emirates A380 with its nose raised on the runway", w: 1280, h: 720 }],
      },
      {
        title: "The water salute",
        text: "Two fire engines met the aircraft with an arch of water, the traditional welcome for a first arrival.",
        points: ["Ceremonial water cannon salute"],
        photos: [{ src: "/images/work/emirates/water-salute-wide.jpg", alt: "Fire engines arch water over the arriving A380", w: 1280, h: 720 }, { src: "/images/work/emirates/water-salute-front.jpg", alt: "The A380 taxis towards the camera under the water salute", w: 1280, h: 720 }],
      },
      {
        title: "The welcome",
        text: "Guests and crew gathered for a ceremony that also honoured the captains of Emirates' first ever flight, Fazle Ghani and Ejaz ul Haq from Pakistan.",
        points: ["Ceremony coverage", "Group portraits"],
        photos: [{ src: "/images/work/emirates/ceremony.jpg", alt: "Guests, pilots and cabin crew in front of an Emirates A380 backdrop", w: 1280, h: 566 }],
      },
      {
        title: "On board",
        text: "Then we stepped inside, to photograph the crew at work in the cabin and at the Onboard Lounge.",
        points: ["Cabin crew portraits", "Onboard Lounge"],
        photos: [{ src: "/images/work/emirates/crew-lounge.jpg", alt: "A member of cabin crew behind the Onboard Lounge bar", w: 1684, h: 1122 }, { src: "/images/work/emirates/crew-economy.jpg", alt: "A member of cabin crew between rows of seats", w: 1684, h: 1122 }],
      },
      {
        title: "On the golf course",
        text: "Away from the airport, we also covered Emirates' golf tournament, from the first tee shot to the guests between holes.",
        points: ["Tournament photography", "Players and guests"],
        photos: [{ src: "/images/work/emirates/golf-emirates-banner.jpg", alt: "A golfer prepares to play in front of an Emirates banner", w: 1600, h: 1066 }, { src: "/images/work/emirates/golf-tee-shot.jpg", alt: "A golfer in a straw hat swings from the tee", w: 1600, h: 1066 }],
      },
    ],
    galleryHead: { label: "More pictures", title: "In the air", em: "and on the green." },
    gallery: [{ src: "/images/work/emirates/crew-portrait.jpg", alt: "A member of cabin crew smiles from behind a row of seats", w: 1684, h: 1122 }, { src: "/images/work/emirates/crew-pair.jpg", alt: "Two members of cabin crew in the economy cabin", w: 1684, h: 1122 }, { src: "/images/work/emirates/crew-business.jpg", alt: "Two members of cabin crew in the business cabin", w: 1684, h: 1122 }, { src: "/images/work/emirates/crew-aisle.jpg", alt: "A member of cabin crew in the aisle", w: 900, h: 600 }, { src: "/images/work/emirates/golf-buggy.jpg", alt: "Players in a golf buggy", w: 1600, h: 1066 }, { src: "/images/work/emirates/golf-player.jpg", alt: "A golfer smiles beside a bag of clubs", w: 1600, h: 1066 }, { src: "/images/work/emirates/golf-gift-bags.jpg", alt: "A host prepares Emirates gift bags for guests", w: 1600, h: 1066 }],
  },
  {
    slug: "lasoona-brave",
    disciplines: ["A"],
    category: "Documentary",
    code: "RF / 002",
    client: "Lasoona",
    title: "Brave, on their own terms.",
    name: "Lasoona Brave Project",
    summary: "Community stories from Swat and Nowshera, carried by the people and places themselves.",
    body: [
      "The production took the team into communities in Swat and Nowshera, letting the people and places carry the story.",
    ],
    tags: ["Documentary film", "Community", "Field production"],
    discipline: "Documentary",
    image: "/images/work/lasoona-clean.jpg",
    imageAlt: "A trainee at work in the Lasoona Brave Project",
    youtubeId: "7mdrPi4nxg0",
  },
  {
    // Facts from the Internet Society's own story on the project, linked on the page. Text is ours.
    slug: "connecting-pakistan",
    disciplines: ["A", "B"],
    category: "Documentary",
    code: "RF / 003",
    client: "Internet Society",
    title: "Girls in rural Pakistan, tackling inequality online.",
    name: "Connecting Pakistan",
    summary: "A documentary for the Internet Society about a solar-powered learning lab in rural Balochistan, and the girls who are changing their futures there.",
    body: [
      "In June 2022, Fatima Baloch left high school. The work around her paid about 200 rupees a day. That October, a new kind of place opened in her community: the WANG Lab of Innovation, or WALI, a solar-powered centre with free internet and training.",
      "The lab was set up by the Welfare Association for New Generation, a nonprofit that sociologist Qaisar Roonjha founded in 2012 to bring education and digital skills to young people who are usually left out. The Internet Society supported the project.",
      "Connecting Pakistan tells the story from inside the community: what a connection changes for a girl, then for her family, and then for everyone around her. Redon Films did both the filming and the photography.",
    ],
    quote: "One connection, and a whole community moves.",
    tags: ["Documentary film", "Photography", "Digital inclusion", "Women & girls", "Community networks"],
    discipline: "Documentary",
    image: "/images/work/connecting-pakistan/session-portrait.jpg",
    imageAlt: "A young woman in orange speaks to a group outdoors, from the Connecting Pakistan film",
    youtubeId: "pLVISbOugOI",
    facts: [
      { label: "Location", value: "Lasbela, Balochistan" },
      { label: "Featured", value: "WANG Lab of Innovation (WALI)" },
      { label: "Lab opened", value: "October 2022, solar-powered" },
      { label: "Our role", value: "Filming and photography" },
    ],
    results: [
      { value: "2012", label: "WANG founded" },
      { value: "2022", label: "The lab opens" },
      { value: "50", label: "Homes funded for families led by women after the 2022 floods" },
    ],
    link: { label: "Read the full story on internetsociety.org", href: "https://www.internetsociety.org/issues/community-networks/success-stories/tackling-inequality-using-the-internet/" },
    scopeHead: { label: "The story", title: "What one connection", em: "can change.", text: "Three places where the internet is doing real work." },
    scope: [
      {
        title: "A lab that runs on sunlight",
        text: "WALI opened in October 2022 with solar power, free internet and training for people who had never had either close to home.",
        points: ["Solar-powered", "Free internet access and training"],
        photos: [{ src: "/images/work/connecting-pakistan/centre-solar-aerial.jpg", alt: "A centre with solar panels on its roof, seen from above", w: 1800, h: 1011 }, { src: "/images/work/connecting-pakistan/computer-lab.jpg", alt: "Women working at computers in the lab", w: 1800, h: 1011 }],
      },
      {
        title: "Room for women to meet",
        text: "Kaka's Garden is a public space made with women in mind and looked after by a volunteer. The community also runs a stitching unit that sells online and shares the profit.",
        points: ["A women-focused public space", "A stitching unit selling online"],
        photos: [{ src: "/images/work/connecting-pakistan/outdoor-session.jpg", alt: "A woman speaks to a circle of women sitting on the grass", w: 2400, h: 1348 }],
      },
      {
        title: "Stories in their own voice",
        text: "Being online also means being heard. Campus Kahani, a podcast by Hafs Qadir, is one of the voices that came out of the community.",
        photos: [{ src: "/images/work/connecting-pakistan/podcast-recording.jpg", alt: "A young woman at a microphone during a recording", w: 1800, h: 1011 }],
      },
    ],
    galleryHead: { label: "From the film", title: "Frames from", em: "Lasbela." },
    gallery: [{ src: "/images/work/connecting-pakistan/family-portrait.jpg", alt: "A woman sitting with three smiling children", w: 1800, h: 1011 }, { src: "/images/work/connecting-pakistan/village-aerial.jpg", alt: "A village and its fields from the air", w: 1800, h: 1011 }],
  },
  {
    // Facts from the printed report. Page 4 credits "Creative Design, Layout, and Printing: Redon Films".
    // The film is ours too (Imran, 27 Dec 2026). Mockups are rendered from the real cover and pages.
    slug: "pta-annual-report",
    disciplines: ["C", "D", "A"],
    category: "Design",
    code: "RF / 004",
    client: "Pakistan Telecommunication Authority",
    title: "Thirty years, one report.",
    name: "PTA Annual Report 2026",
    summary: "Creative design, layout, printing and the film for the Pakistan Telecommunication Authority's 30 Years Commemorative Edition.",
    body: [
      "The Annual Report 2026 is the Pakistan Telecommunication Authority's record of the financial year 2025-26, and its 30 Years Commemorative Edition. Redon Films handled the creative design, the layout, the printing and the film that goes with it.",
      "The report covers a year of telecom data, policy and milestones in eight chapters. Our job was to make it feel like one story: a cover led by people, a clear page for every number, and a single visual world that holds from the first page to the last.",
    ],
    quote: "5G. The Future is Here.",
    tags: ["Creative design", "Layout", "Infographics", "Printing", "Film"],
    discipline: "Design, print & film",
    image: "/images/work/pta/hero.jpg",
    imageAlt: "Three copies of the PTA Annual Report 2026 standing side by side",
    youtubeId: "yyHvFyobJ7Q",
    facts: [
      { label: "Edition", value: "30 Years Commemorative Edition" },
      { label: "Covers", value: "Financial year 2025-26" },
      { label: "Format", value: "A4 portrait, eight chapters" },
      { label: "Our role", value: "Creative design, layout, printing and film" },
    ],
    scopeHead: { label: "Inside the report", title: "Page by", em: "page.", text: "From the cover to the finished copies." },
    scope: [
      {
        title: "The cover",
        text: "Faces from across the country run up a bold diagonal, each one on a phone. Below them, a lit skyline of Pakistan's landmarks sits under a glowing arc of network lines, with the 5G message up front.",
        points: ["5G: The Future is Here", "30 Years Commemorative Edition mark"],
        photos: [{ src: "/images/work/pta/detail.jpg", alt: "Close view of the report cover and page edges", w: 1800, h: 1200 }],
      },
      {
        title: "Thirty years, one spread",
        text: "The Authority's journey from 1996 to 2026 reads as a single colour-coded timeline across two pages, so three decades can be followed at a glance.",
        points: ["Timeline: 30 Years of Connecting Pakistan"],
        photos: [{ src: "/images/work/pta/open1.jpg", alt: "The report open at the 30-year timeline", w: 1800, h: 1200 }],
      },
      {
        title: "Numbers you can read",
        text: "Subscribers, infrastructure, data usage and finances each have an infographic page. Icons, gauges and simple charts do the explaining, and one palette ties them together.",
        points: ["Dedicated infographics section", "One chart style throughout"],
        photos: [{ src: "/images/work/pta/pages.jpg", alt: "Infographic pages laid out beside the report cover", w: 1800, h: 1200 }],
      },
      {
        title: "Chapters that open wide",
        text: "Each chapter starts with a full double-page picture on near-black, with one large number and a short title. They give the reader a pause between pages of data.",
        photos: [{ src: "/images/work/pta/open2.jpg", alt: "The report open at chapter six, Advancing Digital Gender Inclusion", w: 1800, h: 1200 }, { src: "/images/work/pta/open3.jpg", alt: "The report open at chapter eight, Strategic Priorities", w: 1800, h: 1200 }],
      },
      {
        title: "In print",
        text: "We printed the report as well as designing it, taking it from the first layout to finished copies.",
        points: ["Printed by Redon Films"],
        photos: [{ src: "/images/work/pta/stack.jpg", alt: "A stack of report copies with one beside it", w: 1800, h: 1200 }],
      },
    ],
  },
];

export const services = [
  { name: "Film & production", text: "Documentaries, brand films and campaign content, from the first conversation to the final colour grade." },
  { name: "Media & coverage", text: "Event photography and video that give a story life beyond the day." },
  { name: "Design & print", text: "Brand identities, publications and print, from concept to finished product." },
  { name: "Events & experiences", text: "Launches, conferences and ceremonies, with creative direction, production and coordination." },
  { name: "Training & mentorship", text: "Practical programmes in filmmaking, photography and communication skills." },
];

// bio: short starter lines written from each role. Replace with each person's own words.
export type Person = { name: string; role: string; photo?: string; bio: string; focus: string[]; /** Longer hover profile, 3–4 lines. Role-based until we have real details. */ profile?: string };

export const team: Person[] = [
  // Order set by Imran, 29 Dec 2026. Titles and profiles follow Imran's notes of 30 Dec 2026.
  { name: "Imran Karim Khattak", role: "Chief Executive Officer", photo: "/images/team/imran-k-khattak.webp", bio: "Leads Redon Films and its vision: stories that make people feel, and move them to act.", focus: ["Leadership", "Strategy", "Storytelling"], profile: "Leads Redon Films as an integrated Media 360 company. He believes in stories that make people feel and move them to act." },
  { name: "Omer Jafri", role: "Executive Director", photo: "/images/team/omer-jafri.webp", bio: "An advisor to Redon Films with more than 30 years of experience.", focus: ["Advisory", "Strategy"], profile: "More than 30 years of experience, and the voice we turn to before every big decision. A trusted advisor who sharpens our thinking and our work." },
  { name: "Rimsha Shabbir", role: "Director - Admin", photo: "/images/team/rimsha-shabbir-3.webp", bio: "Runs the administration that keeps the studio, its people and its projects in order.", focus: ["Administration", "Operations"], profile: "Runs the administration behind the studio, keeping people, paperwork and schedules in order so every project has what it needs to move." },
  { name: "Jawad Hussain Shah", role: "Director Projects", photo: "/images/team/jawad-h-shah-suit.webp", bio: "Leads our projects from the first plan to final delivery.", focus: ["Projects", "Delivery"], profile: "Leads our projects from the first plan to final delivery, keeping the brief, the team and the timeline together at every step." },
  { name: "Faisal Rehman Khan", role: "Head of Media", photo: "/images/team/faisal-r-khan-suit.webp", bio: "Leads our media work, bringing stories from location to screen.", focus: ["Media", "Production"], profile: "Leads our media work, from planning the shoot and guiding the crew on the day to shaping the film in the edit." },
  { name: "Abdurrahman Mahmood Butt", role: "Associate Director & Producer", photo: "/images/team/abdurrahman-mahmood-butt.webp", bio: "Keeps our clients and our crews in step.", focus: ["Client coordination", "Producing"], profile: "The link between our clients and our crew. Listens closely, keeps everyone in step and sees each brief through from first call to final delivery." },
  { name: "Rayyan Bin Asim", role: "Director & Producer", photo: "/images/team/rayyan-bin-asim-suit.webp", bio: "Shoots documentaries and ad films with a creative eye.", focus: ["Documentaries", "Ad films"], profile: "A creative eye behind the camera. Shoots documentaries and ad films that stay with you long after the screen goes dark." },
  { name: "Areeba Shabbir", role: "Event Planner", photo: "/images/team/areeba-shabbir.webp", bio: "Plans our events, with experience of major clients across the region.", focus: ["Event planning"], profile: "Plans events down to the last detail, with experience gained working with major clients across the region." },
  { name: "Fiza Zahid", role: "Associate Director & Producer", photo: "/images/team/fiza-zahid.webp", bio: "Turns loose ideas into finished stories.", focus: ["Directing", "Producing"], profile: "Every great film starts as a loose idea. Fiza gives it a shape, a schedule and a heartbeat, then sees it all the way to the screen." },
  { name: "Mahrukh Munir", role: "Visual Artist", photo: "/images/team/mahrukh-munir.webp", bio: "Art director and visual designer behind the look of many of our projects.", focus: ["Art direction", "Visual design"], profile: "An art director and visual designer who gives our ideas their look. Her design work runs through many of our projects, from first sketch to final artwork." },
  { name: "Muhammad Hamid Iqbal", role: "Associate Director & Producer", photo: "/images/team/muhammad-hamid-iqbal-suit.webp", bio: "Works with our clients to deliver communications solutions.", focus: ["Client projects", "Communications"], profile: "Works side by side with our clients, turning what they need to say into communications solutions that reach the right people." },
];

// Imran's list of 22 clients and partners, 29 Dec 2026. White versions of their own logo files.
// `s` corrects the size, so every logo looks equally big.
export type ClientLogo = { name: string; src: string; w: number; h: number; s: number };
export const clientLogos: ClientLogo[] = [
  { name: "Government of Pakistan", src: "/images/clients/white/government-of-pakistan.png", w: 261, h: 300, s: 1.3 },
  { name: "Emirates", src: "/images/clients/white/emirates.png", w: 434, h: 300, s: 1.18 },
  { name: "UNOPS", src: "/images/clients/white/unops.png", w: 900, h: 132, s: .9 },
  { name: "Pakistan Telecommunication Authority", src: "/images/clients/white/pta.png", w: 373, h: 253, s: 1.05 },
  { name: "USAID", src: "/images/clients/white/usaid.png", w: 900, h: 269, s: 1.05 },
  { name: "British High Commission, Islamabad", src: "/images/clients/white/british-high-commission.png", w: 512, h: 420, s: 1.4 },
  { name: "Telenor", src: "/images/clients/white/telenor.png", w: 325, h: 300, s: .95 },
  { name: "Internet Society", src: "/images/clients/white/internet-society.png", w: 900, h: 300, s: 1 },
  { name: "Ministry of IT & Telecom", src: "/images/clients/white/ministry-of-it-telecom.png", w: 660, h: 267, s: 1.12 },
  { name: "U.S. Embassy", src: "/images/clients/white/us-department-of-state.png", w: 420, h: 420, s: 1.25 },
  { name: "UNFPA", src: "/images/clients/white/unfpa.png", w: 645, h: 300, s: 1.12 },
  { name: "Virgin Atlantic", src: "/images/clients/white/virgin-atlantic.png", w: 900, h: 216, s: 1 },
  { name: "Universal Service Fund", src: "/images/clients/white/universal-service-fund.png", w: 446, h: 420, s: 1.3 },
  { name: "International Rescue Committee", src: "/images/clients/white/international-rescue-committee.png", w: 900, h: 225, s: 1.0 },
  { name: "Pakistan Digital Authority", src: "/images/clients/white/pakistan-digital-authority.png", w: 799, h: 300, s: 1.0 },
  { name: "Global Digital Inclusion Partnership", src: "/images/clients/white/global-digital-inclusion-partnership.png", w: 900, h: 166, s: 1.05 },
  { name: "Pepsi", src: "/images/clients/white/pepsi.png", w: 300, h: 300, s: .98 },
  { name: "PAGE Foundation", src: "/images/clients/white/page-foundation.png", w: 716, h: 300, s: 1.02 },
  { name: "National Productivity Organization", src: "/images/clients/white/npo-pakistan.png", w: 549, h: 300, s: 0.95 },
  { name: "LASOONA", src: "/images/clients/white/lasoona.png", w: 702, h: 300, s: 1.12 },
  { name: "Sindh People's Housing for Flood Affectees", src: "/images/clients/white/sphf.png", w: 550, h: 300, s: 1.15 },
  { name: "Social Development Direct", src: "/images/clients/white/social-development-direct.png", w: 900, h: 260, s: 1.02 },
];

export const clients = [...clientLogos.map((l) => l.name), "HEC", "Mobilink Microfinance Bank"];

export const credits = [
  ["Lasoona", "Documentary production in Swat & Nowshera", "Films"],
  ["Pakistan Telecommunication Authority", "Annual Report design, printing & launch film", "Design"],
  ["Internet Society", "Connectivity documentary, Lasbela, Balochistan", "Films"],
  ["Universal Service Fund", "14th August celebration, two-day event & production", "Event"],
  ["Universal Service Fund", "CCC Forum at Serena Hotel, Islamabad", "Event"],
  ["Pakistan Alliance for Girls Education", "Achieve: Empowering Girls Through Cricket, short film", "Films"],
  ["Internet Society & PTA", "CCC workshop", "Event"],
  ["Pathfinder", "Universal Acceptance Day workshop", "Event"],
  ["Internet Society", "Pakistan Peering Community Roadshow & promo film", "Event"],
  ["Internet Society, PTA, PITB & APNIC", "IX Technical Workshop & RPKI in Pakistan", "Event"],
  ["USF × Asia-Pacific Telecommunity", "Three-day event at Serena Hotel", "Event"],
  ["Internet Society", "Two-day CCC workshop, Sargodha", "Event"],
] as const;

// SHOWREEL 2026, on the Redon Films YouTube channel. The poster is a photo from Connecting Pakistan.
export const showreel = {
  youtubeId: "9K3ZePqtDLw",
  poster: "/images/work/connecting-pakistan/outdoor-session.jpg",
  posterAlt: "A woman speaks to a circle of women outdoors, from Connecting Pakistan",
};

export type MenuItem = { n: string; label: string; sub: string; href: string; image: string; pos?: string };
export const menu: MenuItem[] = [
  { n: "01", label: "Home", sub: "Back to the start", href: "/", image: "/images/work/connecting-pakistan/outdoor-session.jpg" },
  { n: "02", label: "About", sub: "What we do", href: "/#capabilities", image: "/images/work/apt/arch-corridor.jpg" },
  { n: "03", label: "Work", sub: "Ideas that made an impact", href: "/work", image: "/images/work/emirates/touchdown.jpg", pos: "70% 60%" },
  { n: "04", label: "Team", sub: "The people behind it", href: "/#team", image: "/images/team/imran-k-khattak.webp" },
  { n: "05", label: "Contact", sub: "Bring us a real brief", href: "/contact", image: "/images/work/ppf/islamabad-faisal-mosque-wide.jpg" },
];

// THE SEVEN VERTICALS (Media 360). Service lists from Imran's brief, 19 Dec 2026.
export type Vertical = {
  key: string; slug: string; name: string; short: string; line: string; text: string;
  services: string[]; image?: string; imageAlt?: string; art?: "print" | "digital";
};
export const verticals: Vertical[] = [
  {
    key: "A", slug: "film", name: "Film & Video Production", short: "Films",
    line: "Stories people feel.",
    text: "Documentaries, corporate films and commercials, shot by our own crews from remote villages to national stages.",
    services: ["Documentary filmmaking", "Corporate films", "Television commercials", "Promotional videos", "Animation & motion graphics", "Photography & videography", "Interviews & digital storytelling"],
    image: "/images/work/lasbela.jpg", imageAlt: "A woman in Lasbela, from our Internet Society documentary",
  },
  {
    key: "B", slug: "communications", name: "Strategic Communications & Media", short: "Communications",
    line: "Messages that move people.",
    text: "Strategy, PR and campaigns that change what people know, think and do, built for governments, UN agencies and development partners.",
    services: ["Strategic communication", "Public relations", "Media campaigns", "Public awareness campaigns", "Advocacy campaigns", "Behaviour change communication", "Content development", "Communication strategies"],
    image: "/images/work/connecting-pakistan/podcast-recording.jpg", imageAlt: "A young woman at a microphone, from the film Connecting Pakistan",
  },
  {
    key: "C", slug: "design", name: "Creative Design & Branding", short: "Design",
    line: "Identities that speak first.",
    text: "Brands, annual reports and campaign visuals with a clear editorial voice, on screen and on paper.",
    services: ["Corporate branding & identity", "Graphic design", "Illustration", "Annual reports", "Publications & editorial design", "Brochures & catalogues", "Infographics", "Campaign key visuals", "Corporate stationery"],
    image: "/images/work/pta/stack.jpg", imageAlt: "The PTA Annual Report 2026, designed and printed by Redon Films",
  },
  {
    key: "D", slug: "print", name: "Printing & Production", short: "Print",
    line: "We own the press.",
    text: "Most agencies design and then send the job out. Our Heidelberg 4-colour offset press and finishing line sit in our own building, so annual reports, publications, campaign material and merchandise go from screen to finished piece under one roof.",
    services: ["Offset printing", "Digital printing", "UV lamination", "Spot UV", "Corporate printing", "Promotional materials", "Giveaways & custom merchandise", "Packaging solutions"],
    art: "print",
  },
  {
    key: "E", slug: "digital", name: "Digital & Technology", short: "Digital",
    line: "Built to be found and used.",
    text: "Websites, software and campaigns that run online, with the content to keep them alive.",
    services: ["Website development", "Software development", "Digital advertising", "Digital marketing", "Social media management", "Digital content solutions", "Online campaigns"],
    art: "digital",
  },
  {
    key: "F", slug: "events", name: "Events & Experiential", short: "Events",
    line: "Rooms people remember.",
    text: "Conferences, symposiums and launches, branded, staged, filmed and documented by one team.",
    services: ["Event management", "Conferences & symposiums", "Exhibition branding", "Stage & screen production", "Event photography & videography", "Event collateral", "Corporate events"],
    image: "/images/work/apt/branding-corner.jpg", imageAlt: "The #APT2026 branding corner at the Serena Hotel, Islamabad",
  },
  {
    key: "G", slug: "training", name: "Training & Capacity Building", short: "Trainings",
    line: "Skills that stay behind.",
    text: "Hands-on programmes that leave teams and young creatives able to tell their own stories.",
    services: ["Media training", "Communication workshops", "Digital literacy", "Organizational capacity building", "Creative & technical training"],
    image: "/images/studio.jpg", imageAlt: "A Redon Films workshop session",
  },
];

// Ideas to Impact: how one brief moves through the studio.
export const steps = [
  { n: "01", name: "Idea", text: "We start with what has to change, and who has to feel it.", uses: ["B"] },
  { n: "02", name: "Strategy", text: "Audiences, messages and channels, set before anything is made.", uses: ["B", "E"] },
  { n: "03", name: "Create", text: "Concepts, scripts, identities and key visuals from one creative team.", uses: ["A", "C"] },
  { n: "04", name: "Produce", text: "Our own crews shoot, edit, animate and grade.", uses: ["A"] },
  { n: "05", name: "Print", text: "Reports, collateral and merchandise come off our own Heidelberg press.", uses: ["D"] },
  { n: "06", name: "Distribute", text: "Websites, social, digital ads and media placements put it in front of people.", uses: ["E", "B"] },
  { n: "07", name: "Activate", text: "Events, exhibitions and training take it into the room.", uses: ["F", "G"] },
];

export const sectors = ["Government", "UN agencies", "Development partners", "NGOs", "Corporates", "Private sector"];

// Numbers section under the hero.
// PLACEHOLDER FIGURES (requested by Imran, 18 Dec 2026). Replace with real numbers before launch.
// Only "10 years" is real: Redon Films (Private) Limited was registered 10 years ago.
export type Stat = { value: string | null; label: string; note?: string };
export const stats: { lead: Stat; cards: Stat[]; row: Stat[] } = {
  lead: { value: "1M+", label: "People reached", note: "through films, campaigns and live events" },
  cards: [
    { value: "250+", label: "Films & documentaries", note: "Films" },
    { value: "120+", label: "Events produced", note: "Events" },
    { value: "300+", label: "Design & print projects", note: "Design" },
    { value: "10", label: "Years since we registered", note: "Since 2016" },
  ],
  row: [
    { value: "60+", label: "Clients & partners" },
    { value: "40+", label: "Districts filmed in" },
    { value: "6", label: "Countries worked in" },
    { value: "5,000+", label: "Hours of footage" },
    { value: "1,500+", label: "People trained" },
    { value: "12", label: "Awards & festival screenings" },
  ],
};
export const statsReady = [stats.lead, ...stats.cards, ...stats.row].every((s) => s.value);
