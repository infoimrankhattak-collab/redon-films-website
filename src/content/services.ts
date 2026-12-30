import type { Faq } from "./seo";

// The service pages at /services/<slug>/. In `text`, `answer` and FAQ answers, links are written as [words](/address/).
export type Service = {
  slug: string;
  /** The matching discipline (A to G) in site.ts. */
  vertical: string;
  /** Short name for links, menus and structured data. */
  name: string;
  /** Search result title, before "| Redon Films". */
  title: string;
  description: string;
  heading: [string, string];
  /** The first paragraph: says plainly what we offer, to whom and where. */
  answer: string;
  intro: string[];
  includesTitle: [string, string];
  includes: { name: string; text: string }[];
  howTitle: [string, string];
  how: { name: string; text: string }[];
  brief: string[];
  image: string;
  imageAlt: string;
  projects: string[];
  related: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "documentary-production",
    vertical: "A",
    name: "Documentary Production",
    title: "Documentary Production Company in Pakistan",
    description: "Redon Films makes documentaries across Pakistan for institutions, UN agencies and NGOs, from research and field filming to the final edit. Based in Islamabad.",
    heading: ["Documentaries", "from the field."],
    answer: "Redon Films is a documentary production company in Islamabad. We research, film and edit documentaries across Pakistan for institutions, development organisations and companies, and our crews handle everything from the first call to the subtitled final film.",
    intro: [
      "Most of the people in our films have never been on camera before. They are farmers, students, trainees and mothers, and they tell their own stories. That takes time before the camera comes out, a small crew that doesn't fill the room, and interviews in the language people think in.",
      "Our films have come from Lasbela in Balochistan, Swat and Nowshera in Khyber Pakhtunkhwa, rural Sindh and Pakpattan in Punjab. One followed a group of Pakistani leaders to the United States.",
    ],
    includesTitle: ["Films that", "document change."],
    includes: [
      { name: "Development and impact documentaries", text: "Films that show what a programme changed, told by the people it reached. They work for donors, boards, launches and public screenings." },
      { name: "Policy and issue films", text: "A subject such as rural internet access, explained through both sides: the people who live with it and the officials who can change it." },
      { name: "Human stories and case studies", text: "Short portraits of one person or family, three to five minutes long, made for websites, social media and events." },
      { name: "Institutional documentaries", text: "The history, work and milestones of an organisation, built from interviews, archive material and new filming." },
      { name: "Photo stories", text: "Stills made alongside the film, so reports, press and social media share the same faces and places." },
      { name: "Versions and access", text: "English and Urdu subtitles, short cuts for social media, and versions with sign language when the audience needs them." },
    ],
    howTitle: ["From research", "to screening."],
    how: [
      { name: "Research", text: "We agree on the one thing the film must leave behind, then look for the people who can carry it." },
      { name: "Field plan", text: "Locations, permissions, travel, local contacts and consent are settled before anyone packs a camera." },
      { name: "Filming", text: "A small crew records interviews, daily life and aerials where they are allowed." },
      { name: "Edit and finish", text: "You review a rough cut first, when changes are easy. Then come colour, sound, titles and subtitles." },
    ],
    brief: ["What should viewers know, feel or do afterwards?", "Who will watch it, and where?", "Which districts or communities are involved?", "Is there a launch date or a donor deadline?", "Which languages and versions do you need?"],
    image: "/images/work/connecting-pakistan/outdoor-session.jpg",
    imageAlt: "A woman speaks to a circle of women on the grass in Lasbela, Balochistan, from the documentary Connecting Pakistan",
    projects: ["connecting-pakistan", "pakistan-policy-film", "lasoona-brave", "bat-for-a-chance", "disability-policy-exchange", "unops-pakistan-floods"],
    related: ["corporate-video-production", "strategic-communications", "photography-videography"],
    faqs: [
      { q: "How long does it take to make a documentary in Pakistan?", a: "It depends on travel, permissions and how many people review the film. As a planning guide, a five-minute documentary filmed in one or two districts usually needs several weeks from the agreed brief to the final version. Tell us your deadline first and we will plan backwards from it." },
      { q: "Can you film in remote areas of Pakistan?", a: "Yes. Our crews have filmed in rural Balochistan, Sindh, Punjab and Khyber Pakhtunkhwa. Remote work needs a local partner, travel time and sometimes permission from the authorities, so we plan these at the start." },
      { q: "Can you turn one documentary into shorter videos?", a: "Yes, and it is best to plan them before filming. Knowing the short versions in advance lets the crew record openings, vertical framing and clean lines for each one." },
    ],
  },
  {
    slug: "corporate-video-production",
    vertical: "A",
    name: "Corporate Video Production",
    title: "Corporate Video Production in Islamabad",
    description: "Corporate films, TV commercials, promotional videos, interviews and animation from Redon Films, a video production company based in F-11 Markaz, Islamabad.",
    heading: ["Corporate films", "people finish watching."],
    answer: "Redon Films is a video production company in Islamabad that makes corporate films, TV commercials, promotional videos, interviews and animation. We write, shoot and edit with our own crews, for companies, regulators and institutions across Pakistan.",
    intro: [
      "A corporate video has one job at a time. It introduces a company, launches a report, explains a service or records a milestone. When a film tries to do all four, people stop watching, so we agree on the job first and cut whatever doesn't help it.",
      "Because design, print and events sit in the same building, a launch film can match the report, the stage screen and the invitation. That is how we worked on the [PTA Annual Report 2026](/work/pta-annual-report/), where one team made the design, the print and the film.",
    ],
    includesTitle: ["Video for", "every job."],
    includes: [
      { name: "Corporate films", text: "Company profiles, leadership messages and year-in-review films for websites, boardrooms and investors." },
      { name: "TV commercials", text: "Concept, script, casting, shoot and post-production for television and digital campaigns." },
      { name: "Institutional films", text: "Films for ministries, regulators and public bodies that explain a mandate, a reform or a year of work in plain words." },
      { name: "Promotional videos", text: "Short films for products, services, reports and events, with versions sized for each platform." },
      { name: "Interview production", text: "Executive, expert and customer interviews with proper light, sound and prompting, in the studio or at your office." },
      { name: "Animation and motion graphics", text: "Explainers, titles, animated data and stage screen loops. For the APT Symposium 2026 we made two animations for the main stage." },
    ],
    howTitle: ["From brief", "to broadcast."],
    how: [
      { name: "Brief", text: "One message, one audience, one place it will be seen first." },
      { name: "Script and storyboard", text: "You approve the words and pictures on paper, where changes cost nothing." },
      { name: "Shoot", text: "Our crew brings camera, light and sound, and a schedule that respects your working day." },
      { name: "Post-production", text: "Edit, colour, sound, graphics, subtitles and every size you need, in one delivery." },
    ],
    brief: ["What is the video for, in one sentence?", "Where will it be shown first?", "How long should it be?", "Who appears on camera, and when are they free?", "Do you have brand guidelines, footage or a script already?"],
    image: "/images/work/emirates/touchdown.jpg",
    imageAlt: "The first Emirates A380 to land in Pakistan touches down at Islamabad International Airport",
    projects: ["emirates", "pta-annual-report", "ccc-policy-dialogue", "apt-symposium-2026"],
    related: ["documentary-production", "photography-videography", "web-development-digital-marketing"],
    faqs: [
      { q: "How much does a corporate video cost in Islamabad?", a: "There is no single rate, because the price follows shooting days, crew size, locations, animation and the number of versions. A one-day interview shoot costs far less than a multi-city film. [Send us your goal, deadline and rough budget](/contact/) and we will quote for that brief." },
      { q: "How long should a corporate video be?", a: "For most websites and social media, 60 to 120 seconds is enough. Films shown at an event or in a meeting can run three to five minutes, because the audience is already in the room." },
      { q: "Do you write the script?", a: "Yes. We interview your team, write the script and storyboard, and shoot only after you approve them. We can also work from a script you already have." },
    ],
  },
  {
    slug: "photography-videography",
    vertical: "A",
    name: "Photography & Videography",
    title: "Corporate & Event Photography in Islamabad",
    description: "Corporate portraits, event photography, product photography and professional videography in Islamabad and across Pakistan, by the Redon Films in-house team.",
    heading: ["Photographs that", "outlast the day."],
    answer: "Redon Films provides corporate photography, event coverage, product photography and professional videography in Islamabad and across Pakistan. You get edited, ready-to-publish pictures and video from one crew.",
    intro: [
      "Event pictures get used long after the event, in annual reports, donor updates, press releases and next year's invitation. So we plan coverage around where the pictures will go, and not only around the programme.",
      "The same care goes into people. For [Haidri Beverages](/work/haidri-beverages/) we worked with small groups around the office and garden, and kept it relaxed so colleagues look the way they do on a good day.",
    ],
    includesTitle: ["Stills and motion,", "one crew."],
    includes: [
      { name: "Corporate photography", text: "Leadership portraits, team pictures, workplaces and industrial sites, in one consistent style for your website and reports." },
      { name: "Event photography", text: "Conferences, symposiums, launches and award ceremonies, from the registration desk to the group photograph." },
      { name: "Event videography", text: "Full recordings, highlight films and short clips, filmed by the same team that takes the photographs." },
      { name: "Product photography", text: "Clean product and packaging pictures for catalogues, online shops and advertising." },
      { name: "Field and programme photography", text: "Documentary pictures of projects and communities, taken with consent and care for the people in them." },
      { name: "Aviation, sports and special coverage", text: "Work that needs access and planning, such as the runway and cabin on the day the first Emirates A380 landed in Pakistan." },
    ],
    howTitle: ["From shot list", "to final files."],
    how: [
      { name: "Shot list", text: "We ask which pictures you must have, who has to be in them and where they will be published." },
      { name: "Recce", text: "For larger events we check the hall, the light and the stage beforehand." },
      { name: "Coverage", text: "Photographers and camera operators split the room, so speakers, guests and details are all covered." },
      { name: "Selection and editing", text: "You receive a chosen and corrected set, not a thousand files to sort through." },
    ],
    brief: ["Date, venue and running times", "People and moments that must be covered", "Where the pictures will be used", "Whether you need same-day pictures", "Whether you want video as well"],
    image: "/images/work/haidri/hero-team-on-steps.jpg",
    imageAlt: "Corporate photography in Islamabad: four colleagues talk on the front steps of the Haidri Beverages office",
    projects: ["haidri-beverages", "emirates", "apt-symposium-2026", "connecting-pakistan", "ccc-training-workshop"],
    related: ["event-management", "corporate-video-production", "documentary-production"],
    faqs: [
      { q: "Do you cover events outside Islamabad?", a: "Yes. We have covered events in Lahore and Sargodha and photographed projects in Balochistan and Khyber Pakhtunkhwa. Travel is included in the quote." },
      { q: "Can we get pictures on the same day?", a: "Yes, if you ask when booking. We agree on a short list for press and social media, and edit those first while the rest of the coverage continues." },
      { q: "Can one team do both photography and video at our event?", a: "Yes. A single crew plans both together, so photographers and camera operators don't block each other and the pictures match the film." },
    ],
  },
  {
    slug: "branding-graphic-design",
    vertical: "C",
    name: "Branding & Graphic Design",
    title: "Branding & Graphic Design Agency in Islamabad",
    description: "Brand identity, graphic design, illustration, infographics and event branding from Redon Films, an integrated creative agency in Islamabad, Pakistan.",
    heading: ["Identities that", "speak first."],
    answer: "Redon Films is a creative agency in Islamabad that designs brand identities, campaign visuals, illustrations, infographics and event branding. Our designers sit next to the film crew and the press, so one identity holds from a badge to a stage screen.",
    intro: [
      "An identity has to survive real use. It gets printed small, projected large, embroidered, animated and dropped into someone else's slide. We test designs in those places before we call them finished.",
      "For the [Community-Centered Connectivity Policy Dialogue](/work/ccc-policy-dialogue/) we drew village life as a white line illustration on deep blue. The same drawing worked on the main screen, the standees, the handouts and the shields.",
    ],
    includesTitle: ["Design that", "holds together."],
    includes: [
      { name: "Branding and identity", text: "Logos, colour, typography and clear guidelines, so your team can use the brand without asking a designer." },
      { name: "Graphic design", text: "Campaign key visuals, posters, brochures, presentations, social media sets and stationery." },
      { name: "Illustration", text: "Original drawings for reports, events and campaigns, when a photograph can't tell the story." },
      { name: "Infographics and data design", text: "Charts and diagrams a busy reader understands at a glance, on paper and on screen." },
      { name: "Event identity", text: "One look for the backdrop, screens, badges, standees and souvenirs." },
      { name: "Motion graphics", text: "Moving versions of the identity for films, social media and stage screens." },
    ],
    howTitle: ["From sketch", "to system."],
    how: [
      { name: "Listen", text: "Who you are, who you need to reach, and what people think of you now." },
      { name: "Explore", text: "A few distinct directions, shown on real items and not only on a white page." },
      { name: "Refine", text: "One direction, developed until it works at every size." },
      { name: "Hand over", text: "Print files, screen files and guidelines, ready to use." },
    ],
    brief: ["What do you do, and for whom?", "New identity, or a refresh of an existing one?", "Where will people see it most?", "Brands you like, and why", "Items you need first, and by when"],
    image: "/images/work/apt/arch-corridor.jpg",
    imageAlt: "Event branding for the APT Symposium 2026 in Islamabad: lit arches over a red carpet beside branded skyline walls",
    projects: ["apt-symposium-2026", "ccc-policy-dialogue", "pta-annual-report", "pakistan-peering-roadshow"],
    related: ["printing-publication-design", "event-management", "web-development-digital-marketing"],
    faqs: [
      { q: "What do we receive at the end of a branding project?", a: "You receive the logo in every version and format you need, the colours and typefaces, templates for the items you agreed, and guidelines that explain how to use them." },
      { q: "Can you design an annual report as well as the brand?", a: "Yes. See our [publication design and printing](/services/printing-publication-design/) page and the [PTA Annual Report 2026](/work/pta-annual-report/)." },
      { q: "Do you design in Urdu as well as English?", a: "Tell us in the brief if you need Urdu or a bilingual design. The two scripts need different type and spacing, so it has to be planned from the first layout." },
    ],
  },
  {
    slug: "printing-publication-design",
    vertical: "D",
    name: "Printing & Publication Design",
    title: "Annual Report Design & Printing in Islamabad",
    description: "Annual reports, publications, brochures and packaging, designed and printed in-house by Redon Films in Islamabad on our own Heidelberg 4-colour offset press.",
    heading: ["We own", "the press."],
    answer: "Redon Films designs and prints annual reports, publications, brochures and corporate material in Islamabad. Our Heidelberg 4-colour offset press and finishing line are in our own building, so your report goes from screen to finished copy under one roof.",
    intro: [
      "When design and print are in different companies, colour shifts, deadlines slip and nobody owns the mistake. With us, the designer can walk to the press and check a sheet.",
      "The Pakistan Telecommunication Authority's [Annual Report 2026](/work/pta-annual-report/) was made this way. We handled the creative design, layout and printing of its 30 Years Commemorative Edition, and the film that goes with it. Unpublished figures never had to leave our hands.",
    ],
    includesTitle: ["From layout", "to finished copy."],
    includes: [
      { name: "Annual reports", text: "Structure, layout, infographics, proofing and print, managed as one job with one deadline." },
      { name: "Publications and books", text: "Research reports, policy papers, event report books, magazines and coffee-table books." },
      { name: "Brochures and catalogues", text: "Folders, profiles and catalogues, designed around how they will be handed out." },
      { name: "Offset and digital printing", text: "Offset for long runs and exact colour, digital for short runs and quick copies." },
      { name: "Finishing", text: "UV lamination, spot UV, gum binding, cutting and folding on site." },
      { name: "Merchandise and packaging", text: "Bags, notebooks, giveaways, corporate stationery and custom packaging." },
    ],
    howTitle: ["From manuscript", "to delivery."],
    how: [
      { name: "Structure", text: "We agree on page count, chapters and what each spread has to say before layout starts." },
      { name: "Design", text: "You approve a few sample spreads first. The rest of the report follows that style." },
      { name: "Proof", text: "Text, figures and colour are signed off on a printed proof." },
      { name: "Print and finish", text: "Plates, press, coating and binding happen in our building, then we deliver." },
    ],
    brief: ["Type of publication and estimated page count", "Size and number of copies", "Is the text final, or still being written?", "Paper, binding or finish you have in mind", "The date copies must be in your hands"],
    image: "/images/work/pta/stack.jpg",
    imageAlt: "A stack of printed copies of the PTA Annual Report 2026, designed and printed by Redon Films in Islamabad",
    projects: ["pta-annual-report", "apt-symposium-2026", "ccc-policy-dialogue"],
    related: ["branding-graphic-design", "strategic-communications", "event-management"],
    faqs: [
      { q: "Can you print a report that another designer made?", a: "Yes. Send us print-ready files and we will check bleed, colour and image quality before making plates. If something won't print well, we will tell you before you pay for it." },
      { q: "Should we choose offset or digital printing?", a: "Offset suits larger quantities and strict brand colours, because the cost per copy falls as the run grows. Digital suits short runs and urgent copies, because it needs no plates." },
      { q: "How early should we start an annual report?", a: "Start the design as soon as the chapter list is settled, even if the final figures are still coming. Approvals usually take longer than printing, so leave time for them." },
    ],
  },
  {
    slug: "web-development-digital-marketing",
    vertical: "E",
    name: "Web, Software & Digital Marketing",
    title: "Web Development & Digital Marketing, Islamabad",
    description: "Websites, custom software, digital advertising, social media management and content writing from Redon Films, a creative media agency in Islamabad, Pakistan.",
    heading: ["Built to be", "found and used."],
    answer: "Redon Films builds websites and software and runs digital advertising, social media and content for organisations in Pakistan. The films, photographs and design your channels need come from the same studio in Islamabad.",
    intro: [
      "Many websites launch well and then go quiet, because nobody planned who would feed them. We plan the content along with the site: what gets published, who approves it and where the pictures come from.",
      "The website you are reading is our own work. We designed it, wrote it and built it, with care for speed on a phone, because that is how most people will open it.",
    ],
    includesTitle: ["Digital work,", "with the content."],
    includes: [
      { name: "Website development", text: "Fast, mobile-friendly websites that search engines can read and your team can update." },
      { name: "Software development", text: "Custom web applications, portals and internal tools, built around how your team works." },
      { name: "Digital advertising", text: "Paid campaigns on search and social platforms, with a clear goal and honest reporting." },
      { name: "Social media marketing", text: "Content calendars, design, short video, publishing and community replies." },
      { name: "Content writing", text: "Website copy, articles, scripts, captions and reports, written in plain language and checked for facts." },
      { name: "Online campaigns", text: "Campaign pages, video and social content that launch together and carry one message." },
    ],
    howTitle: ["From plan", "to upkeep."],
    how: [
      { name: "Goals", text: "What visitors should find, do or ask for, and how you will know it worked." },
      { name: "Structure and content", text: "Pages, words and pictures are planned before the design starts." },
      { name: "Design and build", text: "You see it working on a private link and comment on the real thing." },
      { name: "Launch and care", text: "We check speed, search and forms, then keep the content and updates coming." },
    ],
    brief: ["Your current website and social media links", "The main thing visitors should do", "Who will write and approve content", "Tools or systems it must connect to", "Your launch date"],
    image: "/images/services/digital.webp",
    imageAlt: "The Redon Films website, designed and built in-house, on a computer and a phone",
    projects: [],
    related: ["branding-graphic-design", "corporate-video-production", "strategic-communications"],
    faqs: [
      { q: "Can you redesign an existing website without losing its search ranking?", a: "Yes, if the move is planned. We list the pages people already find, keep or redirect every address, and carry over the content that brings visitors in." },
      { q: "Do you also make the photos and videos for our website and social media?", a: "Yes. Filming, photography and design are done by the same studio, so your channels don't have to rely on stock pictures." },
      { q: "Can you guarantee first place on Google?", a: "No, and nobody honestly can. We can make a site fast, clear and useful, fix what blocks search engines, and publish content that answers real questions. Those are what improve your chances." },
    ],
  },
  {
    slug: "strategic-communications",
    vertical: "B",
    name: "Strategic Communications & PR",
    title: "Strategic Communications & PR in Pakistan",
    description: "Communication strategy, public relations, awareness and advocacy campaigns for government, UN agencies and NGOs in Pakistan, produced by one team in Islamabad.",
    heading: ["Messages that", "move people."],
    answer: "Redon Films plans and produces communication strategies, public relations, and awareness and advocacy campaigns in Pakistan. We work with government bodies, UN agencies, development partners and companies, and we make the films, design, print and events that carry the message.",
    intro: [
      "A campaign usually fails quietly. The poster is good, but it answers a question nobody asked, or it runs where the audience never looks. So we start with the audience: what they believe now, what stops them, and whom they trust.",
      "Our films for the Internet Society show the approach. [Pakistan Policy Film](/work/pakistan-policy-film/) puts farmers and policymakers in the same story, because the subject, how rural Pakistan gets online, needs both of them.",
    ],
    includesTitle: ["Strategy, and", "everything it needs."],
    includes: [
      { name: "Strategic communications", text: "Audiences, messages, channels, a calendar and measures, written as a plan your team can follow." },
      { name: "Public relations", text: "Press material, media invitations, briefings and coverage for launches, events and announcements." },
      { name: "Media campaigns", text: "One idea carried across television, print, outdoor, social media and events." },
      { name: "Public awareness campaigns", text: "Clear, tested messages on subjects such as health, education, rights and digital access." },
      { name: "Advocacy campaigns", text: "Evidence and human stories that help decision-makers see an issue and act on it." },
      { name: "Behaviour change communication", text: "Material built around what makes a new habit easier, not only around information." },
    ],
    howTitle: ["From insight", "to impact."],
    how: [
      { name: "Understand", text: "Read the research you have, speak to the audience and find the real barrier." },
      { name: "Decide", text: "Choose one main message, the people who should say it and the places it will be seen." },
      { name: "Produce", text: "Film, design, print and digital content are made together, so they match." },
      { name: "Learn", text: "Watch what people respond to, and change what isn't working." },
    ],
    brief: ["What has to change, and for whom?", "What does the audience believe or do today?", "Any research, baseline or donor guidance", "Languages and regions", "Budget range and reporting requirements"],
    image: "/images/work/ppf/digital-dera-group-01.jpg",
    imageAlt: "A village elder and children give a thumbs up at Digital Dera, from a documentary on internet access in rural Pakistan",
    projects: ["pakistan-policy-film", "connecting-pakistan", "unops-female-police", "werise"],
    related: ["documentary-production", "event-management", "web-development-digital-marketing"],
    faqs: [
      { q: "Do you work with NGOs and UN agencies?", a: "Yes. The portfolio includes work with UNOPS, the Internet Society, Lasoona, the National Rural Support Programme and Pakistan Alliance for Girls Education, among others. See [our work](/work/)." },
      { q: "What is the difference between awareness and advocacy?", a: "An awareness campaign speaks to the public and helps people understand or do something. Advocacy speaks to decision-makers and asks them to change a policy, budget or practice. Many programmes need both, with different messages." },
      { q: "Can you work from a strategy we already have?", a: "Yes. We can take an existing strategy and produce the campaign, or review it first and tell you where the message or channels could be stronger." },
    ],
  },
  {
    slug: "event-management",
    vertical: "F",
    name: "Event Management",
    title: "Event Management Company in Islamabad",
    description: "Conferences, symposiums, launches and workshops in Islamabad and across Pakistan. Redon Films handles planning, branding, stage, registration and coverage.",
    heading: ["Rooms people", "remember."],
    answer: "Redon Films is an event management company in Islamabad for conferences, symposiums, launches and workshops. One team handles the concept, venue, branding, stage, registration, programme, photography, film and final report.",
    intro: [
      "In October 2026 we ran the [APT Symposium 2026](/work/apt-symposium-2026/) at the Serena Hotel: three days, eleven sessions, 45 speakers and more than 200 participants from across the Asia-Pacific. We made everything from the badges to the report book.",
      "Smaller events get the same attention. A one-day dialogue still needs a clear programme, a registration desk that moves and a microphone that works the first time.",
    ],
    includesTitle: ["From first sketch", "to last photograph."],
    includes: [
      { name: "Conferences and symposiums", text: "Multi-day programmes with dignitaries, international speakers, delegates and media." },
      { name: "Workshops and roadshows", text: "Training days and technical sessions, set up for working and not only for listening." },
      { name: "Launches and corporate events", text: "Report launches, celebrations, award ceremonies and annual gatherings." },
      { name: "Event branding and stage design", text: "Backdrops, screens, standees, media walls, badges, lanyards and shields in one identity." },
      { name: "Registration and delegate care", text: "Desks, passes, concierge, seating, name plates, souvenirs and dinners." },
      { name: "Coverage and reporting", text: "Photography, highlight films, media coverage and a printed event report." },
    ],
    howTitle: ["From concept", "to closing."],
    how: [
      { name: "Concept", text: "The purpose, the guest list, the feeling in the room and the identity that holds it together." },
      { name: "Plan", text: "Venue layout, programme, suppliers, print and a minute-by-minute run sheet." },
      { name: "Build", text: "Stage, screens, branding and sound go in, and are tested before the first guest arrives." },
      { name: "Run and report", text: "Our team runs the day and covers it. You receive the pictures, the film and the report." },
    ],
    brief: ["Purpose and type of event", "Date, city and preferred venue", "Expected guests, and any dignitaries or international delegates", "Services you need, or everything", "Budget range"],
    image: "/images/work/apt/hall-lounges-large.jpg",
    imageAlt: "Conference set-up in Islamabad: lounges for dignitaries facing the stage in Shamadan Hall, Serena Hotel",
    projects: ["apt-symposium-2026", "ccc-policy-dialogue", "pakistan-peering-roadshow", "universal-acceptance-day-2025", "ix-technical-workshop", "werise"],
    related: ["photography-videography", "branding-graphic-design", "training-capacity-building"],
    faqs: [
      { q: "How early should we book an event company in Islamabad?", a: "For a conference with international guests, start several months ahead, because venues, visas and speakers take the longest. A one-day workshop can be arranged in a few weeks if the venue is free." },
      { q: "Can you manage events outside Islamabad?", a: "Yes. We have managed technical events in Lahore and worked on a rural workshop in Sargodha." },
      { q: "Can you make an event accessible?", a: "Yes. At [Universal Acceptance Day 2025](/work/universal-acceptance-day-2025/) speakers were signed from the stage throughout. Step-free routes, seating, sign language and readable slides are easiest to arrange at the planning stage." },
    ],
  },
  {
    slug: "training-capacity-building",
    vertical: "G",
    name: "Training & Capacity Building",
    title: "Media Training & Capacity Building in Pakistan",
    description: "Media training, communication workshops, digital literacy and creative training for organisations and young people in Pakistan, designed and run by Redon Films.",
    heading: ["Skills that", "stay behind."],
    answer: "Redon Films designs and runs media training, communication workshops, digital literacy and capacity building programmes in Pakistan. The sessions are practical, so participants leave with something they made themselves.",
    intro: [
      "People forget slides and remember what they did with their hands. We build a session around one task that participants can finish, repeat and take home.",
      "At the [Sargodha workshop](/work/ccc-sargodha-workshop/) for the Internet Society and the National Rural Support Programme, participants cut and tested their own network cables, then set up routers and switches in small working networks.",
    ],
    includesTitle: ["Practical training,", "in the room."],
    includes: [
      { name: "Media training", text: "Interview practice on camera for leaders and spokespeople, with playback and honest feedback." },
      { name: "Communication workshops", text: "Writing, messaging, presentations and social media for programme and public affairs teams." },
      { name: "Filmmaking and photography", text: "Hands-on courses for young creatives and in-house teams, including filming well with a phone." },
      { name: "Digital literacy", text: "Safe and useful internet skills for communities, schools and women's groups." },
      { name: "Capacity building", text: "Longer programmes that help an organisation run its own communications." },
      { name: "Workshop delivery", text: "Venue, material, certificates, photography and reporting for training you run with your own experts." },
    ],
    howTitle: ["From need", "to know-how."],
    how: [
      { name: "Ask", text: "What participants can do today, and what they should be able to do afterwards." },
      { name: "Design", text: "An agenda built on exercises, with material in the right language." },
      { name: "Teach", text: "Small groups, real equipment and a trainer within reach." },
      { name: "Follow up", text: "Material to keep, and a short report on what participants achieved." },
    ],
    brief: ["Who are the participants, and how many?", "What should they be able to do afterwards?", "City, venue and number of days", "Language of instruction", "Equipment and internet available"],
    image: "/images/work/sargodha/cable-making-demo-02.jpg",
    imageAlt: "A trainer shows participants how to prepare a network cable at a rural workshop in Sargodha, Punjab",
    projects: ["ccc-sargodha-workshop", "ccc-training-workshop", "ix-technical-workshop", "werise"],
    related: ["event-management", "strategic-communications", "photography-videography"],
    faqs: [
      { q: "Can you train our team at our own office?", a: "Yes. Media training and communication workshops work well at your office. We bring the camera, lights and material." },
      { q: "How many people should join a practical workshop?", a: "For hands-on work, keep it to five or six people for each trainer or set of equipment. Larger groups are possible with more trainers." },
      { q: "Do participants receive certificates?", a: "Yes, we can design and print certificates for your programme, as we did for the workshop at the Pakistan Telecommunication Authority." },
    ],
  },
];

/** How the services are grouped on /services/. */
export const serviceGroups: { name: string; text: string; slugs: string[] }[] = [
  { name: "Film & Video", text: "Stories shot by our own crews, from remote villages to national stages.", slugs: ["documentary-production", "corporate-video-production"] },
  { name: "Photography", text: "People, events, products and places, ready to publish.", slugs: ["photography-videography"] },
  { name: "Creative, design & print", text: "One editorial voice, from the logo to the printed copy.", slugs: ["branding-graphic-design", "printing-publication-design"] },
  { name: "Digital & technology", text: "Websites, software and campaigns, with the content to keep them alive.", slugs: ["web-development-digital-marketing"] },
  { name: "Communications, events & training", text: "The plan, the message and the room where people meet it.", slugs: ["strategic-communications", "event-management", "training-capacity-building"] },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
