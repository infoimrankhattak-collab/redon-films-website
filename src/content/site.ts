// All site content lives here until a CMS (e.g. Sanity) is connected.
// Source: www.redonfilms.com and the APT 2026 event report.

export const site = {
  name: "Redon Films",
  legalName: "Redon Films (Private) Limited",
  url: "https://www.redonfilms.com",
  email: "info@redonfilms.com",
  phone: "+92 333 2057534",
  whatsapp: "https://wa.me/923332057534",
  address: "Second Floor, F-11 Markaz, Islamabad",
  tagline: "Media 360. Ideas to Impact.",
  positioning: "An integrated Media 360, creative, communications & production company.",
  description:
    "Redon Films is an integrated Media 360 company in Islamabad, Pakistan: film and video, strategic communications, design and branding, in-house printing, digital, events and training, from the first idea to the final impact.",
  socials: [
    { name: "Instagram", href: "https://instagram.com/redonfilms" },
    { name: "LinkedIn", href: "https://pk.linkedin.com/company/redonfilms" },
    { name: "YouTube", href: "https://www.youtube.com/channel/UCtudjJSwazw22Yg7LztXZXg" },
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
  category: "Documentary" | "Event" | "Design";
  image: string;
  imageAlt: string;
  youtubeId?: string;
  /** A film we host ourselves, when it isn't on YouTube. */
  video?: { src: string; poster: string };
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
    gallery: [
      { src: "/images/work/apt/backdrop.jpg", alt: "Media wall with APT, Ministry of IT & Telecom and USF logos", w: 1888, h: 1150 },
      { src: "/images/work/apt/session-speaker.jpg", alt: "A speaker presenting during one of the sessions", w: 935, h: 624 },
      { src: "/images/work/apt/souvenir-presentation.jpg", alt: "A souvenir presented to a speaker on stage", w: 935, h: 624 },
      { src: "/images/work/apt/welcome-dinner.jpg", alt: "Delegates at the welcome dinner", w: 896, h: 760 },
    ],
    scope: [
      {
        title: "The look",
        text: "We created the symposium identity: Islamabad's landmarks set against an illuminated digital grid, joining national identity with connectivity. It ran as a static design across print and as two screen animations on stage.",
        points: ["Key artwork and #APT2026 hashtag", "Static design and two screen animations", "One identity on every surface"],
        photos: [{ src: "/images/work/apt/main-stage.jpg", alt: "The key artwork on the main stage screens", w: 998, h: 510 }],
      },
      {
        title: "The hall",
        text: "We laid out Shamadan Hall at the Serena Hotel: sofa lounges for dignitaries facing the stage, delegates behind them at draped tables with country flags and name plates, and a stage with lounge chairs, a podium and LED screens.",
        points: ["Dignitary lounges and delegate seating", "Country flags and name plates", "Stage, podium and LED screens"],
        photos: [{ src: "/images/work/apt/hall-lounges.jpg", alt: "Dignitary sofa lounges set out in Shamadan Hall", w: 617, h: 415 }, { src: "/images/work/apt/hall-tables.jpg", alt: "Draped delegate tables under purple uplighting", w: 610, h: 415 }],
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
        photos: [{ src: "/images/work/apt/opening-group.jpg", alt: "Dignitaries on stage at the opening ceremony", w: 1008, h: 760 }, { src: "/images/work/apt/pottery-plate.jpg", alt: "A hand-painted Multani blue pottery plate presented on stage", w: 667, h: 445 }],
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
    youtubeId: "PB2HRMam-7A",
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
    video: { src: "/video/ccc-policy-dialogue.mp4", poster: "/images/work/ccc/promo-poster.jpg" },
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
    slug: "jhuggiwala",
    disciplines: ["A", "B"],
    category: "Documentary",
    code: "RF / 001",
    client: "Universal Service Fund",
    title: "A village, reconnected.",
    name: "The Jhuggiwala Story",
    summary: "A once-remote village tells, in its own voice, what changed when the connection arrived.",
    body: [
      "The Jhuggiwala Story follows a village that was once cut off, and the changes that came with connectivity.",
      "Residents tell their own stories about access, opportunity and what a connection makes possible in daily life.",
    ],
    quote: "Digital inclusion, told by the people who live it.",
    tags: ["Documentary film", "Digital inclusion", "Field production"],
    discipline: "Documentary",
    image: "/images/work/jhuggiwala.jpg",
    imageAlt: "Technicians installing equipment for The Jhuggiwala Story",
    youtubeId: "s89JDyuNDbs",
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
    image: "/images/work/lasoona.jpg",
    imageAlt: "A trainee at work in the Lasoona Brave Project",
    youtubeId: "plvHzvbDIGc",
  },
  {
    slug: "lasbela-connectivity",
    disciplines: ["A", "B"],
    category: "Documentary",
    code: "RF / 003",
    client: "Internet Society",
    title: "The signal reaches Lasbela.",
    name: "Lasbela connectivity",
    summary: "Girls in rural Lasbela, Balochistan, tackling inequality through the internet.",
    body: [
      "The documentary follows girls in Lasbela, Balochistan, who use connectivity to challenge inequality.",
      "It shows access through learning, ambition and everyday use rather than statistics.",
    ],
    quote: "Connection, seen through the eyes of the people it empowers.",
    tags: ["Documentary film", "Digital inclusion", "Development communications"],
    discipline: "Documentary",
    image: "/images/work/lasbela.jpg",
    imageAlt: "A smiling woman in Lasbela from the Connecting Pakistan documentary",
    youtubeId: "F0aSyRMBrLE",
  },
  {
    slug: "pta-annual-report",
    disciplines: ["C", "A"],
    category: "Design",
    code: "RF / 004",
    client: "Pakistan Telecommunication Authority",
    title: "A year, beautifully told.",
    name: "PTA Annual Report 2026",
    summary: "The Pakistan Telecommunication Authority's annual report for the year of its 30th anniversary, designed by Redon Films.",
    body: [
      "Redon Films designed the Pakistan Telecommunication Authority's Annual Report 2026, published as PTA marked 30 years of service.",
      "The report turns a full year of the telecom sector, from coverage and investment to the arrival of 5G, into pages people can read.",
    ],
    tags: ["Report design", "Editorial design", "Film"],
    discipline: "Editorial design · Film",
    image: "/images/work/pta-annual-report.jpg",
    imageAlt: "Collage of news coverage from the PTA Annual Report launch film",
    youtubeId: "zahye1po7ks",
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
  { name: "Imran K. Khattak", role: "Chief Executive Officer", photo: "/images/team/imran-k-khattak.webp", bio: "Leads Redon Films and its vision: stories that make people feel, and move them to act.", focus: ["Leadership", "Strategy", "Storytelling"], profile: "Leads Redon Films as an integrated Media 360 company. He believes in stories that make people feel and move them to act." },
  { name: "Omer Jafri", role: "Executive Director", photo: "/images/team/omer-jafri.webp", bio: "Runs the studio day to day, keeping every production, client and deadline on track.", focus: ["Operations", "Client partnerships"], profile: "Runs the studio day to day, keeping productions, budgets, clients and deadlines moving together across every discipline." },
  { name: "Rimsha Shabbir", role: "Director Programs", photo: "/images/team/rimsha-shabbir.webp", bio: "Shapes and manages programmes with development partners, from first brief to final report.", focus: ["Programmes", "Partnerships"], profile: "Shapes and manages programmes with development partners, turning their goals into a clear plan from first brief to final report." },
  { name: "Mussawir Gill", role: "Creative Director", photo: "/images/team/mussawir-gill.webp", bio: "Sets the creative direction, so every frame, page and stage looks and feels like one idea.", focus: ["Creative direction", "Design"], profile: "Sets the creative direction, so every frame, page, screen and stage looks and feels like one idea." },
  { name: "Jawad H. Shah", role: "Director & Producer", photo: "/images/team/jawad-h-shah.webp", bio: "Directs and produces films in the field, from the first shot list to the final cut.", focus: ["Directing", "Producing"], profile: "Directs and produces films in the field, from the first shot list to the final cut, with people telling their own stories." },
  { name: "Rayyan Bin Asim", role: "Director & Producer", photo: "/images/team/rayyan-bin-asim.webp", bio: "Directs and produces documentaries and brand films with an eye for real people and places.", focus: ["Directing", "Producing"], profile: "Directs and produces documentaries and brand films, taking a story from research and shoot to the edit and grade." },
  { name: "Faisal R. Khan", role: "Director & Producer", photo: "/images/team/faisal-r-khan.webp", bio: "Directs and produces, bringing stories from location to screen.", focus: ["Directing", "Producing"], profile: "Directs and produces, planning the shoot, leading the crew on the day and shaping the film in the edit." },
  { name: "Muhammad Hamid Iqbal", role: "Associate Director & Producer", bio: "Works alongside our directors to plan, shoot and produce films from brief to delivery.", focus: ["Directing", "Producing"], profile: "Works alongside our directors to plan, shoot and produce films, keeping each production organised from brief to delivery." },
  // TODO: roles for the two below
  { name: "Areeba Shabbir", role: "Team member", photo: "/images/team/areeba-shabbir.webp", bio: "Part of the Redon Films team.", focus: ["Redon Films"] },
  { name: "Mahrukh Munir", role: "Team member", photo: "/images/team/mahrukh-munir.webp", bio: "Part of the Redon Films team.", focus: ["Redon Films"] },
];

export const clientLogos = [
  { name: "Emirates", src: "/images/clients/emirates.png", w: 561, h: 399 },
  { name: "USAID", src: "/images/clients/usaid.png", w: 727, h: 230 },
  { name: "Internet Society", src: "/images/clients/isoc.png", w: 768, h: 263 },
  { name: "Pakistan Telecommunication Authority", src: "/images/clients/pta.png", w: 605, h: 415 },
  { name: "UNOPS", src: "/images/clients/unops.png", w: 728, h: 120 },
  { name: "U.S. Department of State", src: "/images/clients/embassy.png", w: 536, h: 528, tonal: true },
];

export const clients = [
  "USAID", "UNOPS", "Internet Society", "PTA", "U.S. Embassy", "British High Commission",
  "Emirates", "Ministry of IT", "Universal Service Fund", "HEC", "Pepsi", "Mobilink Microfinance Bank",
];

export const credits = [
  ["Lasoona", "Documentary production in Swat & Nowshera", "Films"],
  ["Pakistan Telecommunication Authority", "Annual Report design, printing & launch film", "Design"],
  ["Internet Society", "Connectivity documentary, Lasbela, Balochistan", "Films"],
  ["Universal Service Fund", "14th August celebration, two-day event & production", "Event"],
  ["Universal Service Fund", "CCC Forum at Serena Hotel, Islamabad", "Event"],
  ["Universal Service Fund", "The Jhuggiwala Story documentary", "Films"],
  ["PAGE", "Sports documentary production", "Films"],
  ["Internet Society & PTA", "CCC workshop", "Event"],
  ["UNOPS", "Frame design & printing", "Design"],
  ["Pathfinder", "Universal Acceptance Day workshop", "Event"],
  ["Internet Society", "Pakistan Peering Community Roadshow & promo film", "Event"],
  ["NPO", "Documentary production", "Films"],
  ["Internet Society, PTA, PITB & APNIC", "IX technical training", "Event"],
  ["International Rescue Committee", "Production partnership", "Films"],
  ["USF × Asia-Pacific Telecommunity", "Three-day event at Serena Hotel", "Event"],
  ["Internet Society", "Two-day CCC workshop, Sargodha", "Event"],
] as const;

// SHOWREEL: put the YouTube ID of Redon's showreel here.
// TEMPORARY: until Imran sends it, this plays The Jhuggiwala Story.
export const showreel = {
  youtubeId: "s89JDyuNDbs",
  poster: "/images/work/jhuggiwala.jpg",
  posterAlt: "Technicians at work in The Jhuggiwala Story",
  isPlaceholder: true,
};

// Other recent credits from the current site, shown as text tiles until we have photos.
export type Credit = { title: string; client: string; category: "Film" | "Event" | "Design" };
export const moreCredits: Credit[] = [
  { title: "14th August celebration", client: "Universal Service Fund", category: "Event" },
  { title: "CCC Forum, Serena Hotel", client: "Universal Service Fund", category: "Event" },
  { title: "Sports documentary", client: "PAGE", category: "Film" },
  { title: "CCC workshop", client: "Internet Society & PTA", category: "Event" },
  { title: "Frame design & printing", client: "UNOPS", category: "Design" },
  { title: "Universal Acceptance Day workshop", client: "Pathfinder", category: "Event" },
  { title: "Peering Community Roadshow & promo film", client: "Internet Society", category: "Event" },
  { title: "Documentary production", client: "NPO", category: "Film" },
  { title: "IX technical training", client: "Internet Society, PTA, PITB & APNIC", category: "Event" },
  { title: "Production partnership", client: "International Rescue Committee", category: "Film" },
  { title: "Two-day CCC workshop, Sargodha", client: "Internet Society", category: "Event" },
];

export const menu = [
  { n: "01", label: "Media 360", sub: "Seven disciplines, one partner", href: "/#capabilities" },
  { n: "02", label: "In-house print", sub: "Our Heidelberg press", href: "/#v-print" },
  { n: "03", label: "Work", sub: "Ideas that made an impact", href: "/work" },
  { n: "04", label: "Team", sub: "The people behind it", href: "/#team" },
  { n: "05", label: "Contact", sub: "Bring us a real brief", href: "/contact" },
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
    image: "/images/work/jhuggiwala.jpg", imageAlt: "Field work from The Jhuggiwala Story",
  },
  {
    key: "C", slug: "design", name: "Creative Design & Branding", short: "Design",
    line: "Identities that speak first.",
    text: "Brands, annual reports and campaign visuals with a clear editorial voice, on screen and on paper.",
    services: ["Corporate branding & identity", "Graphic design", "Illustration", "Annual reports", "Publications & editorial design", "Brochures & catalogues", "Infographics", "Campaign key visuals", "Corporate stationery"],
    image: "/images/work/pta-annual-report.jpg", imageAlt: "The PTA Annual Report, designed and printed by Redon",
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
