import type { Faq } from "./seo";

// Articles at /insights/<slug>/. In text, links are written as [words](/address/).
// To add one: copy an entry, give it a new slug and today's date. It joins the list, the sitemap and the menus by itself.
export type Block =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } };

export type Article = {
  slug: string;
  /** Shown on the page. */
  title: string;
  /** Search result title, before "| Redon Films". */
  seoTitle: string;
  description: string;
  topic: string;
  published: string;
  updated?: string;
  image: string;
  imageAlt: string;
  /** The answer in two or three sentences, shown first. */
  short: string;
  sections: { h: string; blocks: Block[] }[];
  faqs?: Faq[];
  services: string[];
  projects: string[];
};

export const articles: Article[] = [
  {
    slug: "how-to-choose-a-production-house-in-pakistan",
    title: "How to choose a production house in Pakistan",
    seoTitle: "How to Choose a Production House in Pakistan",
    description: "A practical guide to choosing a production house in Pakistan: what to check in a portfolio, how to compare quotes, the questions to ask and the warning signs.",
    topic: "Hiring a team",
    published: "2026-12-29",
    image: "/images/work/ccc/panel-side-view.jpg",
    imageAlt: "A panel discussion on stage, seen from the side, during an event filmed in Islamabad",
    short: "Choose a production house by watching complete films similar to yours, asking who will actually work on your project, and comparing quotes line by line instead of by the total. Settle ownership, revisions and delivery formats in writing before the first shooting day.",
    sections: [
      {
        h: "Start with the job, not the company",
        blocks: [
          { p: "Most disappointing films begin with a brief that says \"we need a video\". Before you contact anyone, write three lines: who will watch it, what they should do afterwards, and where they will see it. A film for a donor meeting, a television spot and a recruitment video need different crews, budgets and lengths." },
          { p: "Those three lines also show you who is listening. A good production house will question them. A weak one will send a price." },
        ],
      },
      {
        h: "Read a portfolio properly",
        blocks: [
          { p: "A showreel is a highlight film. It shows the best two seconds of every project, which tells you about the camera and very little about storytelling. Ask for two or three complete films close to what you need, and check these points:" },
          { ul: [
            "Do you still want to watch after thirty seconds?",
            "Can you hear every word? Poor sound is the most common sign of a rushed shoot.",
            "Do the people on camera seem comfortable, or do they recite?",
            "Is it clear what the film wanted you to understand?",
            "What exactly did the company do: the whole film, only the camera work, or only the edit?",
          ] },
          { p: "The last question matters in Pakistan, where several companies often work on one project and all of them show it. There is nothing wrong with that, as long as they tell you which part was theirs." },
        ],
      },
      {
        h: "Compare quotes line by line",
        blocks: [
          { p: "Two quotes for \"one five-minute film\" can describe very different work. Ask each company to break its price into the same lines, so that you compare like with like." },
          { table: { head: ["Line in the quote", "What to ask"], rows: [
            ["Pre-production", "Are the script, storyboard and location visit included?"],
            ["Shooting days", "How many days, how many hours, and how many people?"],
            ["Equipment", "Which camera, lights and sound? Is a drone included, and who gets permission?"],
            ["Travel", "Are transport, meals and hotels included or added later?"],
            ["Post-production", "How many rounds of changes? Are colour, music licence and graphics included?"],
            ["Versions", "Are subtitles, short cuts and vertical versions included?"],
            ["Tax", "Is sales tax included in the total or added on top?"],
          ] } },
          { p: "When one quote is far below the others, something on this list is usually missing. Find out what it is before you sign, because you will probably need it later." },
        ],
      },
      {
        h: "Eight questions to ask in the first meeting",
        blocks: [
          { ol: [
            "Who will direct our film, and can we meet that person?",
            "Which of your past projects is closest to ours, and what went wrong on it?",
            "Which parts do you do in-house and which do you give to others?",
            "How do you handle consent when you film communities or children?",
            "What happens if it rains, or a speaker cancels?",
            "When do we see the first cut, and how do we send comments?",
            "Who owns the final film and the raw footage?",
            "How long do you keep our files, and how are they backed up?",
          ] },
          { p: "Listen to the second answer carefully. Every experienced crew has had a difficult shoot. A team that says nothing ever goes wrong is new, or not being open with you." },
        ],
      },
      {
        h: "Warning signs",
        blocks: [
          { ul: [
            "A price before any questions about your audience or deadline.",
            "Only a showreel, and no complete films.",
            "Vague answers about who did the work in the portfolio.",
            "Unlimited revisions. That usually means nobody has planned the edit.",
            "Full payment in advance, with no written schedule.",
          ] },
        ],
      },
      {
        h: "Put these points in the agreement",
        blocks: [
          { p: "The agreement can be short. It should name the deliverables with their length and format, the schedule, the number of revision rounds, the payment stages, who owns the film and footage, and what happens if either side postpones. For government and donor projects, add the approval chain, because the film can only move as fast as the slowest approval." },
        ],
      },
    ],
    faqs: [
      { q: "Is it better to hire a freelancer or a production house?", a: "A good freelancer suits a simple shoot with one camera and a clear plan. A production house suits work that needs several skills at once, such as script, crew, animation, permissions and a fixed deadline, because someone is responsible for the whole result." },
      { q: "Should the production house be in the same city?", a: "It helps for meetings and studio days, but it is not essential. For films in several provinces, experience of travelling and working with local partners matters more than the address." },
    ],
    services: ["corporate-video-production", "documentary-production"],
    projects: ["pakistan-policy-film", "emirates", "apt-symposium-2026"],
  },
  {
    slug: "planning-a-corporate-video-shoot-in-islamabad",
    title: "Planning a corporate video shoot in Islamabad",
    seoTitle: "Planning a Corporate Video Shoot in Islamabad",
    description: "Weather, light, traffic, locations, drones and permissions: how to plan a corporate video shoot in Islamabad, with a schedule for a one-day shoot.",
    topic: "Corporate video",
    published: "2026-12-29",
    image: "/images/work/ppf/islamabad-faisal-mosque-wide.jpg",
    imageAlt: "An aerial view of Faisal Mosque and the Margalla Hills in Islamabad, filmed by Redon Films",
    short: "A one-day corporate shoot in Islamabad works best with one main indoor location, a second location nearby, and written permission for anything outside your own building. Check the current rules before you plan a drone, and book your speakers before the crew.",
    sections: [
      {
        h: "Choose the season and the hour",
        blocks: [
          { p: "Islamabad looks its best in spring, roughly from March to April, and again in autumn, from October to November, when the air is clear and the Margalla Hills show behind the city. The monsoon brings green hills and sudden rain in July and August, so outdoor days in those months need an indoor plan. Winter light is soft and beautiful but short, and hazy mornings can hide the hills." },
          { p: "In any season, plan outdoor pictures for the first two hours after sunrise and the last two before sunset. Keep the middle of the day for interviews and offices, where you control the light." },
        ],
      },
      {
        h: "Pick locations that need less moving",
        blocks: [
          { p: "Every move costs more time than people expect: packing, loading, driving, parking, security at the next gate, and setting up again. Allow at least 90 minutes for each. Two locations in a day is comfortable. Four means that none of them gets enough time." },
          { p: "When you choose a room for interviews, visit it at the hour you plan to film, and listen before you look. Generators, air conditioning, the call to prayer, a school next door and lift doors all end up in the recording. A plain quiet room is better than a beautiful noisy one." },
        ],
      },
      {
        h: "Sort out permission early",
        blocks: [
          { p: "Your own office is easy. For other places, ask in writing and carry a printed copy on the day, because the guard at the gate has not read your email. Parks, public buildings, hotels, malls and housing societies each have their own office that decides. Areas near government buildings, embassies and military sites are sensitive, so don't film there without clear written approval." },
          { h3: "Drones" },
          { p: "Don't put a drone in the plan until someone has checked the rules for that week. The Islamabad administration has several times banned drones across the capital for two months at a time under Section 144. The most recent order we know of was [reported by Dawn in February 2026](https://www.dawn.com/news/1976170). Ask the district administration and the civil aviation authority for the current position, and have a high rooftop ready as the second choice." },
          { h3: "Crews working for foreign media" },
          { p: "If your film is for a foreign media outlet, separate rules apply. Guidelines from the Ministry of Information's External Publicity Wing, [reported by Dawn in August 2026](https://www.dawn.com/news/2020579), ask production houses and freelancers who assist foreign media to register, and ask foreign media staff for a No Objection Certificate to work outside Islamabad, Lahore and Karachi. A company film for your own use is a different case, but check if a foreign broadcaster is involved." },
        ],
      },
      {
        h: "Prepare the people on camera",
        blocks: [
          { p: "Executives are the hardest part of a corporate shoot to schedule and the easiest to waste. Book them first, then build the day around them. Give each speaker a 45-minute slot for ten minutes of talking: a few minutes to settle, one warm-up question, and time to repeat the important answer." },
          { ul: [
            "Send topics and not a script. People who memorise sentences sound like it.",
            "Ask them to avoid thin stripes, small checks and noisy jewellery.",
            "Ask for full sentences that repeat the question, so the interviewer can be cut out.",
            "Decide on Urdu, English or both beforehand, and record each language as a separate take.",
          ] },
        ],
      },
      {
        h: "A working schedule for one day",
        blocks: [
          { table: { head: ["Time", "What happens"], rows: [
            ["07:00", "Outdoor pictures of the building and city in soft light"],
            ["09:00", "Crew sets up light and sound in the interview room"],
            ["10:00", "First interview"],
            ["11:00", "Second interview"],
            ["12:00", "People at work, details, products"],
            ["13:00", "Lunch and prayers"],
            ["14:15", "Move to the second location, or film the remaining interviews"],
            ["16:00", "Team pictures and walking shots in the late light"],
            ["17:30", "Copy the footage twice before anyone leaves"],
          ] } },
          { p: "On Fridays, move the break earlier and make it longer. During Ramadan, plan a shorter day that starts early, and don't schedule heavy outdoor work in the afternoon." },
        ],
      },
      {
        h: "Leave the day with more than one video",
        blocks: [
          { p: "The crew, the lights and the managing director are all in one room, which won't happen again for a year. Before the day, list the other things you need: three short answers for LinkedIn, new portraits for the website, a vertical version for social media. Adding them to the plan costs little. Coming back for them costs another day." },
        ],
      },
    ],
    faqs: [
      { q: "How many videos can we film in one day?", a: "One main film of two to three minutes and three to five short clips is realistic, if everyone is in one or two locations. The limit is usually the number of speakers and not the camera work." },
      { q: "Do we need permission to film in our own office?", a: "Normally you only need approval from your company and the building management. Tell reception and security, and let staff know so that anyone who doesn't want to appear can say so." },
    ],
    services: ["corporate-video-production", "photography-videography"],
    projects: ["pakistan-policy-film", "haidri-beverages", "emirates"],
  },
  {
    slug: "documentary-filmmaking-in-pakistan",
    title: "Documentary filmmaking in Pakistan: a field guide",
    seoTitle: "Documentary Filmmaking in Pakistan: A Field Guide",
    description: "How documentaries get made in Pakistan's villages and cities: finding the story, working with local partners, consent, language, power, sound and permissions.",
    topic: "Documentary",
    published: "2026-12-29",
    image: "/images/work/ppf/digital-dera-conversation.jpg",
    imageAlt: "Villagers in conversation at Digital Dera in Punjab, filmed for a documentary by Redon Films",
    short: "A documentary in Pakistan depends more on trust and preparation than on equipment. Work with a local partner, visit before you film, interview people in their own language, get real consent, and plan power, sound and permissions for each district separately.",
    sections: [
      {
        h: "Find the person before the topic",
        blocks: [
          { p: "\"Internet access in rural areas\" is a topic. A girl who left school and found a computer lab in her own village is a story. Viewers follow people, and the topic arrives with them." },
          { p: "Look for someone who wants something, faces a real obstacle and is still in the middle of it. If everything is already solved, you will only have interviews about the past. The story behind [Connecting Pakistan](/work/connecting-pakistan/), filmed in Lasbela, starts with a girl who left high school. Only then does it reach the solar-powered lab that opened near her." },
        ],
      },
      {
        h: "Go with someone the community knows",
        blocks: [
          { p: "Arriving in a village with cameras and no introduction creates polite, empty footage. A local organisation, teacher or elder can explain who you are, why you came and when you will leave. They will also tell you what not to ask in front of others." },
          { p: "If you can, visit once without a camera. You will learn where the light falls, when people are free, who talks easily and which road floods. That one day usually saves two later." },
          { p: "Think about who is on your crew. In many places women will speak more freely to a woman, and in some homes a male crew can't enter at all. Decide this when you choose the team and not at the door." },
        ],
      },
      {
        h: "Ask for consent that means something",
        blocks: [
          { p: "A signature on an English form is not consent if the person can't read it. Explain in their language what the film is about, where it will be shown, that it may stay online for years, and that they can say no without losing any help or service. Record that conversation on camera as well as on paper." },
          { ul: [
            "For children, get permission from a parent or guardian and ask the child too.",
            "Don't show school names, home locations or full names of children.",
            "Take extra care with survivors of violence, displaced families and patients. Offer to hide faces and voices.",
            "Never promise help in exchange for an interview.",
          ] },
        ],
      },
      {
        h: "Let people speak their own language",
        blocks: [
          { p: "Someone who thinks in Sindhi, Balochi, Pashto or Saraiki will give you short, careful answers in Urdu. In their own language they will joke, argue and remember. Bring an interpreter who understands interviews, ask for the meaning during the break, and keep listening to the voice even when you don't know the words." },
          { p: "Budget for this in the edit. Every hour of interview needs transcription and translation with time codes, checked by a second speaker of the language. A subtitle that is nearly right can change what a person said." },
        ],
      },
      {
        h: "Plan for power, dust and sound",
        blocks: [
          { ul: [
            "Assume there is no electricity. Carry enough batteries for a full day and a way to charge in the vehicle.",
            "In summer, cameras overheat before people do. Film early and late, and keep the equipment in the shade.",
            "Dust gets into everything. Change lenses inside the car with the engine off.",
            "Put a microphone on the speaker and another one near. Motorbikes, tube wells and fans are louder than you remember.",
            "Copy every card twice each evening, and keep the two copies in different bags.",
          ] },
        ],
      },
      {
        h: "Check permissions district by district",
        blocks: [
          { p: "There is no single form that covers all of Pakistan. Some districts expect you to inform the deputy commissioner's office, some areas need a No Objection Certificate, and drones have their own rules that change with the security situation. Your local partner will usually know who has to be told." },
          { p: "Foreign media have a separate process. Guidelines [reported by Dawn in August 2026](https://www.dawn.com/news/2020579) require foreign media staff to hold a certificate from the External Publicity Wing for work outside Islamabad, Lahore and Karachi, documentaries included, and ask the local production houses that support them to register. Confirm the current text with the External Publicity Wing before you book travel." },
        ],
      },
      {
        h: "Go back with the film",
        blocks: [
          { p: "Show the finished film to the people in it, before the public launch if you can. It is good manners, it catches mistakes, and it is often the best screening you will have. It also means the next crew that comes to that village will be welcome." },
        ],
      },
    ],
    faqs: [
      { q: "How big should a documentary crew be?", a: "For village and home interviews, three or four people is usually enough: a director, a camera operator, someone on sound and a local coordinator. A larger crew changes how people behave." },
      { q: "How much footage do you need for a five-minute film?", a: "Plan for two to four strong interviews and at least twice as much time filming daily life. Films get stuck in the edit because there are too few pictures of life, and rarely because there are too few interviews." },
    ],
    services: ["documentary-production", "strategic-communications"],
    projects: ["connecting-pakistan", "pakistan-policy-film", "lasoona-brave"],
  },
  {
    slug: "video-storytelling-for-development-projects",
    title: "Why video storytelling matters in development projects",
    seoTitle: "Video Storytelling for Development Projects",
    description: "What video can and can't do for a development project, when to start filming, how to show results honestly, and a story structure that programme teams can use.",
    topic: "Development communication",
    published: "2026-12-29",
    image: "/images/work/connecting-pakistan/computer-lab.jpg",
    imageAlt: "Women work at computers in a community learning lab in Lasbela, Balochistan",
    short: "Video helps a development project when it shows one person's change in a way that numbers can't, and connects that change to the evidence. It works best when filming starts early in the project, not in the last month.",
    sections: [
      {
        h: "What a film does that a report can't",
        blocks: [
          { p: "A report can say that a certain number of women completed a digital skills course. It can't show the moment someone types her own name for the first time, or her father watching from the door. A film puts the reader of the report in that room." },
          { p: "This matters for three groups. Donors and boards see what their decision did. Policymakers meet people they rarely have in a meeting. And other communities see someone like themselves, which persuades more than any expert can." },
        ],
      },
      {
        h: "What a film can't do",
        blocks: [
          { p: "Video is not evaluation. One moving story doesn't prove that a programme worked, and a film should not suggest that it does. Use the story to help people care and the data to help them decide. If the evaluation showed mixed results, the film can say so. Audiences trust a project more when it admits what was hard." },
        ],
      },
      {
        h: "Start filming in the first quarter",
        blocks: [
          { p: "The usual request comes in the final month: the project is closing and the donor wants a video. By then the change has already happened, and all that is left is people describing it. There is no \"before\"." },
          { p: "A little filming at the start fixes this. It doesn't need a large budget." },
          { table: { head: ["Stage", "What to film", "Effort"], rows: [
            ["Start", "Daily life and the problem, two or three possible characters", "One or two days"],
            ["Middle", "The work itself, including setbacks", "One or two days"],
            ["End", "The same people and places, and what is different", "Two or three days"],
          ] } },
          { p: "If a full crew can't come at the start, a trained field officer with a phone can still record steady pictures of a road, a classroom or a queue at a water pump. Those plain pictures become priceless a year later." },
        ],
      },
      {
        h: "A structure that programme teams can use",
        blocks: [
          { ol: [
            "A person, in a place, doing something ordinary.",
            "What they want, and what stands in the way.",
            "What changed, and who made it happen. Often it is the community, not the project.",
            "What it means beyond this one person. Here the number belongs.",
            "What is still unfinished.",
          ] },
          { p: "Notice what is missing: the logo, the project title and the list of partners. They belong at the end. A film that opens with four logos has told the viewer it is a formality." },
        ],
      },
      {
        h: "Keep the dignity of the person",
        blocks: [
          { p: "Avoid sad music over silent faces. Let people speak, name what they are good at and show them making decisions. Ask yourself whether you would be comfortable if this were your own mother on the screen. In [Bat for a Chance](/work/bat-for-a-chance/), the girls are players and teammates first." },
          { p: "Consent needs care too. We describe how we ask for it in our [field guide to documentary filmmaking](/insights/documentary-filmmaking-in-pakistan/)." },
        ],
      },
      {
        h: "Measure what the film did",
        blocks: [
          { p: "Views say little. Decide on one or two signs before the launch: how many partner meetings used the film, how many people came to the enrolment desk after a screening, whether an official quoted it, or how much of it people watched. Then write down what you learned for the next one." },
        ],
      },
    ],
    faqs: [
      { q: "How long should a development project film be?", a: "Three to five minutes works for events and donor meetings. Cut a version of 60 to 90 seconds for social media, and keep a longer version only if there is a real audience for it." },
      { q: "Can we use footage filmed on phones?", a: "Yes, especially for early stages and places a crew can't reach. Hold the phone sideways, keep it still for ten seconds, film close to the subject and record sound near the speaker." },
    ],
    services: ["documentary-production", "strategic-communications"],
    projects: ["connecting-pakistan", "bat-for-a-chance", "lasoona-brave"],
  },
  {
    slug: "video-production-for-ngos-and-government",
    title: "Video production for NGOs and government organisations",
    seoTitle: "Video Production for NGOs & Government in Pakistan",
    description: "How to commission a video in a public body or NGO: writing terms of reference, comparing bids, approvals, visibility rules, accessibility and archiving.",
    topic: "Commissioning",
    published: "2026-12-29",
    image: "/images/work/ccc/hall-full.jpg",
    imageAlt: "A full hall at a policy dialogue for government and development partners in Islamabad",
    short: "Public and donor-funded videos succeed or fail in the terms of reference. State the audience and purpose, define the deliverables exactly, judge bids on similar complete films, name one person who collects comments, and ask for subtitles and source files from the start.",
    sections: [
      {
        h: "Write terms of reference a filmmaker can price",
        blocks: [
          { p: "\"A high-quality documentary of international standard\" can't be priced, so bidders guess, and the bids can't be compared. Describe the work instead." },
          { ul: [
            "Purpose and audience, in two sentences.",
            "Deliverables: number of films, length of each, languages, subtitles and formats.",
            "Locations by district, and the expected number of filming days.",
            "What you will provide: contacts, transport, letters of introduction, existing footage.",
            "Number of review rounds, and how many days each review takes on your side.",
            "Deadline, and the event or report it is tied to.",
            "Ownership of the film and raw footage.",
          ] },
          { p: "If you know the budget range, say so. Hiding it doesn't lower the price. It only means you receive ideas you can't afford, or ones that are too small." },
        ],
      },
      {
        h: "Judge bids on evidence",
        blocks: [
          { p: "Rules in many organisations lean towards the lowest price. Where you can use a combined technical and financial score, decide the technical criteria first and make them visible in the terms." },
          { table: { head: ["Criterion", "Good evidence"], rows: [
            ["Relevant work", "Two complete films for a similar audience, with the bidder's role stated"],
            ["Approach", "A one-page treatment for your film, not a company history"],
            ["Team", "Names and roles of the people who will really do the work"],
            ["Field experience", "Examples of filming in similar districts"],
            ["Safeguarding", "How they handle consent, children and sensitive subjects"],
            ["Plan", "A schedule that includes your review time"],
          ] } },
        ],
      },
      {
        h: "Make approvals faster",
        blocks: [
          { p: "In public projects the filming takes days and the approvals take weeks. Three habits help. First, approve the script, because a sentence is quicker to change on paper than in a finished film. Second, name one person who collects every comment and settles contradictions before they reach the editor. Third, show senior officials the rough cut early, with a note on what is still unfinished, so that nobody sees the film for the first time a day before the launch." },
        ],
      },
      {
        h: "Handle logos and visibility without spoiling the film",
        blocks: [
          { p: "Donors and ministries have rules for logos, order, size and disclaimers. Collect the guidelines and the original logo files in the first week. Place the partners together at the end, on a clean background, for long enough to read. If a logo has to appear at the start, keep it short." },
        ],
      },
      {
        h: "Make it accessible from the start",
        blocks: [
          { p: "Public information should reach everyone. Subtitles help deaf viewers, and also the many people who watch with the sound off. Consider a sign language version, a clear voice-over that describes important pictures, and a version in the regional language. Adding these at the script stage is simple. Adding them after approval means opening the project again." },
          { p: "The same thinking applies to events. At [Universal Acceptance Day 2025](/work/universal-acceptance-day-2025/) in Islamabad, speakers were signed from the stage throughout." },
        ],
      },
      {
        h: "Keep what you paid for",
        blocks: [
          { p: "Staff change, and films get lost on somebody's laptop. Ask for a final package: the master file, a web version, a version without subtitles, subtitle files, the script, consent records, the music licence and the raw footage on a drive with a simple list of contents. Store two copies in two places. Next year's film will start from there." },
        ],
      },
    ],
    faqs: [
      { q: "What should a government video tender include?", a: "It should state the audience and purpose, the exact deliverables, locations, filming days, review rounds, deadline, ownership and the scoring criteria. Without these, bidders price different things and the bids can't be compared fairly." },
      { q: "Should an NGO ask for raw footage?", a: "Yes, but put it in the terms of reference, because storage and handover take time. Also agree on how the footage may be used later, in line with the consent people gave." },
    ],
    services: ["corporate-video-production", "documentary-production", "strategic-communications"],
    projects: ["pakistan-policy-film", "disability-policy-exchange", "universal-acceptance-day-2025"],
  },
  {
    slug: "corporate-event-photography-and-videography",
    title: "Photography and videography for corporate events: a planning guide",
    seoTitle: "Corporate Event Photography & Video: Planning Guide",
    description: "How to plan photography and video for a conference or corporate event: crew size, the shot list, light, same-day pictures, consent and what to ask for afterwards.",
    topic: "Events",
    published: "2026-12-29",
    image: "/images/work/apt/session-speaker.jpg",
    imageAlt: "A speaker presents at the APT Symposium 2026 at the Serena Hotel, Islamabad",
    short: "Decide where the pictures will be used before you book the crew. Give photographers a short list of essential people and moments, let them see the hall in advance, and agree on same-day pictures, delivery dates and usage in writing.",
    sections: [
      {
        h: "Begin with the last page",
        blocks: [
          { p: "Ask where the pictures will end up. A press release needs one strong picture within an hour. An annual report needs large, calm photographs with space for text. Next year's invitation needs a full hall. Social media needs vertical clips. When the photographer knows this, they stop collecting general pictures and look for the ones you need." },
        ],
      },
      {
        h: "How many people do you need?",
        blocks: [
          { p: "One photographer can't be at the stage and the registration desk at the same time. As a rough guide:" },
          { table: { head: ["Event", "Photo", "Video"], rows: [
            ["Half-day meeting, one room", "One photographer", "One camera for highlights"],
            ["One-day conference", "Two photographers", "Two cameras, plus sound from the desk"],
            ["Several days or parallel sessions", "One per room, plus one roaming", "One camera team per room, plus one for highlights"],
          ] } },
          { p: "If you want a full recording of the talks, say so. Recording a session from start to finish and collecting material for a highlight film are two different jobs, and one operator can't do both well." },
        ],
      },
      {
        h: "Write a shot list on one page",
        blocks: [
          { ul: [
            "The people who must be photographed, with their pictures if the crew doesn't know them.",
            "Fixed moments with times: the opening, signing, shields, group photograph.",
            "Things you paid for: stage, backdrop, standees, printed material, before guests arrive.",
            "Partners' logos in use, because sponsors will ask.",
            "Guests talking, listening and laughing. These are used more than podium pictures.",
          ] },
          { p: "Name one person from your team who stays near the photographer and knows the guests. This does more for the result than a better camera." },
        ],
      },
      {
        h: "Look at the light on the stage",
        blocks: [
          { p: "Many event pictures fail for one reason: a bright LED screen behind a speaker standing in the dark. Ask the stage team for a soft white light on the podium and the panel seats, and test it with the screen on. Coloured light looks good on walls and bad on faces, so keep it away from the speakers. At the [APT Symposium 2026](/work/apt-symposium-2026/), one team planned the stage and the coverage together, which makes this much easier." },
        ],
      },
      {
        h: "Take the group photograph before lunch",
        blocks: [
          { p: "After lunch, a third of the room is gone. Put the group photograph in the printed programme, just before the first long break. Choose the place beforehand, mark where the front row stands, and have someone with a loud voice arrange people. Ten minutes is enough for a hundred guests if the space is ready." },
        ],
      },
      {
        h: "Tell guests they may be photographed",
        blocks: [
          { p: "Put a line in the invitation and a sign at the registration desk. Offer a simple way to opt out, such as a coloured sticker on the badge. For workshops with children or people in sensitive situations, ask for permission individually." },
        ],
      },
      {
        h: "Agree on what you receive",
        blocks: [
          { ul: [
            "Same day: five to fifteen edited pictures for press and social media.",
            "Within a few days: the selected and corrected set, in folders by session.",
            "Within one to three weeks: the highlight film, usually 60 to 120 seconds.",
            "File names with the date and event, so you can still find them in three years.",
            "Written permission to use the pictures in print, online and by your partners.",
          ] },
        ],
      },
    ],
    faqs: [
      { q: "How many photos should we expect from a one-day event?", a: "A carefully chosen set of 150 to 300 pictures is more useful than two thousand unedited files. Ask for a selection that covers every session and every important guest." },
      { q: "Is event video worth it if we already have photographs?", a: "It is worth it if you will invite people again, report to a sponsor or want the content online. A 90-second film shows the atmosphere and the scale in a way photographs can't." },
    ],
    services: ["photography-videography", "event-management"],
    projects: ["apt-symposium-2026", "pakistan-peering-roadshow", "ccc-training-workshop"],
  },
  {
    slug: "strategic-communications-for-development-organisations",
    title: "How strategic communications help development organisations",
    seoTitle: "Strategic Communications for Development",
    description: "What strategic communications means for NGOs and development partners, how it differs from publicity, and a one-page plan your programme team can fill in today.",
    topic: "Communications",
    published: "2026-12-29",
    image: "/images/work/ccc-pta/chart-discussion.jpg",
    imageAlt: "A participant explains a point on a wall chart during a workshop at PTA in Islamabad",
    short: "Strategic communications connects what an organisation says to what it is trying to change. It chooses one audience, one message and a few channels on purpose, so that communication supports the programme instead of only reporting on it.",
    sections: [
      {
        h: "Publicity reports, strategy changes",
        blocks: [
          { p: "Many organisations communicate a lot. There is a newsletter, a ribbon cutting, a social media post for every international day. Most of it says \"we did this\". That is publicity. It has its place, but it rarely changes what anyone does." },
          { table: { head: ["", "Publicity", "Strategic communications"], rows: [
            ["Starts from", "An activity that happened", "A change you want"],
            ["Speaks to", "Everyone", "One defined group"],
            ["Says", "What we did", "What you can do, and why it helps you"],
            ["Is planned", "After the event", "With the programme design"],
            ["Is judged by", "Coverage and likes", "What people know, believe or do"],
          ] } },
        ],
      },
      {
        h: "Where it helps a programme",
        blocks: [
          { h3: "Uptake" },
          { p: "A service nobody knows about, or nobody trusts, is an empty building. Communication explains who it is for, what it costs and what happens on the first visit." },
          { h3: "Policy" },
          { p: "Officials are short of time. A two-page brief, a three-minute film and one well-prepared meeting will do more than a 90-page report. [Pakistan Policy Film](/work/pakistan-policy-film/) was made for exactly this kind of conversation. It takes a licensing question and shows the people it affects." },
          { h3: "Trust" },
          { p: "Rumours fill silence. An organisation that explains its work regularly, in the local language and through people who are known locally, has something to stand on when a difficult day comes." },
          { h3: "Funding" },
          { p: "Donors remember a clear story. Good communication also means that proof, pictures and quotes are ready when the next proposal is due." },
        ],
      },
      {
        h: "Find the real barrier",
        blocks: [
          { p: "The most expensive mistake is to treat every problem as a lack of information. Suppose mothers don't bring children for a check-up. They may not know about it, or they may know and have no transport, or a relative may disapprove, or the last visit was humiliating. A poster only helps in the first case." },
          { p: "Ask ten people from the audience before you write a single message. Ten honest conversations will show you the pattern, and they cost less than one billboard." },
        ],
      },
      {
        h: "A plan on one page",
        blocks: [
          { p: "Fill in these lines with your programme team. If you can't complete one of them, that is the next thing to find out." },
          { ol: [
            "The change: what will be different, by when?",
            "The people: who exactly has to act? Name one group.",
            "Today: what do they believe and do now?",
            "The barrier: what stops them?",
            "The message: one sentence, in words they would use themselves.",
            "The messenger: whom do they already trust?",
            "The places: two or three channels they really use.",
            "The proof: which fact or story makes it believable?",
            "The sign: how will you know in three months whether it is working?",
          ] },
        ],
      },
      {
        h: "Choose channels by habit, not by fashion",
        blocks: [
          { p: "In one district the most useful channel is a WhatsApp group of teachers. In another it is the Friday gathering, the local radio station or a lady health worker at the door. A national hashtag can help with journalists and officials and still never reach the village the programme is about. Match the channel to the person you named in line two." },
        ],
      },
      {
        h: "Bring communications in at the design stage",
        blocks: [
          { p: "When the communications person arrives after the programme is designed, all they can do is announce it. When they are in the room from the start, they can point out that the name is confusing, that the form is in the wrong language, or that filming should begin now while there is still a \"before\" to show. We explain that last point in [why video storytelling matters in development projects](/insights/video-storytelling-for-development-projects/)." },
        ],
      },
    ],
    faqs: [
      { q: "Is strategic communications the same as public relations?", a: "Public relations is one part of it. PR looks after relationships with the media and the public. Strategic communications also covers audiences, messages, behaviour change, internal communication and how all of it supports the organisation's goals." },
      { q: "Does a small NGO need a communications strategy?", a: "Yes, but it can fit on one page. A small team gains the most from it, because it shows what to stop doing." },
    ],
    services: ["strategic-communications", "documentary-production", "training-capacity-building"],
    projects: ["pakistan-policy-film", "ccc-policy-dialogue", "werise"],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
