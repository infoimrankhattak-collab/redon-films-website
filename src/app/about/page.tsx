import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ClosingCta from "@/components/m360/ClosingCta";
import { ProjectCards } from "@/components/seo/Cards";
import Faqs from "@/components/seo/Faqs";
import JsonLd from "@/components/seo/JsonLd";
import PageHead from "@/components/seo/PageHead";
import Rich from "@/components/seo/Rich";
import { companyFaqs, type Faq } from "@/content/seo";
import { clients, site, steps } from "@/content/site";
import { breadcrumbs, leadership, pageMeta, people, projectsBySlug, slugOf, webPage } from "@/lib/seo";

const seo = {
  path: "/about/",
  title: "About Us: Media Production House in Islamabad",
  description: "Redon Films (Pvt.) Ltd. is a media production house and creative agency in F-11 Markaz, Islamabad, founded in 2016. Meet our leadership, clients and work.",
  image: "/images/studio.jpg",
};
export const metadata: Metadata = pageMeta(seo);
const trail = [{ name: "About", path: seo.path }];

// From the company profile (December 2026).
const audiences = [
  ["Government", "Regulators, ministries and public funds, with annual reports, national events and policy films."],
  ["UN agencies", "Field stories and training films that show what a programme changes on the ground."],
  ["Development partners", "Conferences, workshops and documentaries, from the first concept to the final report."],
  ["NGOs", "Community stories from Swat to Lasbela, told by the people living them."],
  ["Corporates", "Launches, awards, portraits and brand coverage for national and global names."],
  ["Private sector", "Identity, print, digital and film for companies that want one team on the job."],
];
const places = [
  ["Islamabad and Rawalpindi", "Symposiums, policy dialogues, launches and our studio"],
  ["Punjab", "Lahore, Sargodha, Pakpattan and Jhuggiwala"],
  ["Sindh", "Flood response in Shahdadkot and training for resilient housing"],
  ["Khyber Pakhtunkhwa", "Swat, Nowshera and inclusive schools"],
  ["Balochistan", "A solar-powered learning lab in Lasbela"],
  ["Abroad", "Oregon and California, Bangkok and Hong Kong"],
];
const faqs: Faq[] = [
  { q: "What is Redon Films?", a: "Redon Films is a media production house and integrated creative agency in Islamabad, Pakistan. It is registered as Redon Films (Private) Limited and works in film, photography, design, printing, digital, communications, events and training." },
  { q: "Where is Redon Films located?", a: `The studio is at ${site.address}, Pakistan. You can call or WhatsApp ${site.phone}, or email ${site.email}. We work across Pakistan and travel abroad for projects.` },
  { q: "Who leads Redon Films?", a: "Imran Karim Khattak is the Chief Executive Officer and Omer Jafri is the Executive Director. The rest of the leadership team is listed [on this page](/about/#leadership)." },
  { q: "Who has Redon Films worked with?", a: "Clients and partners include the Pakistan Telecommunication Authority, Universal Service Fund, Ministry of IT & Telecom, Internet Society, UNOPS, the U.S. Embassy, Emirates and Haidri Beverages. You can see the projects in [our work](/work/)." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[webPage({ ...seo, type: "AboutPage" }), breadcrumbs(trail), ...people()]} />
      <PageHead trail={trail} label="About Redon Films" title="Everything media." em="One team.">
        <p className="se-answer">Redon Films is a premium media production house and integrated creative agency in Islamabad, Pakistan. Since 2016 we have made films, photographs, publications, campaigns and events for public institutions, development organisations and companies.</p>
      </PageHead>

      <section className="section se-two" style={{ paddingTop: 0 }}>
        <div className="se-pic"><Image src="/images/studio.jpg" alt="Participants during a Redon Films workshop session" fill preload fetchPriority="high" sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div>
        <div className="se-text">
          <h2 className="h2">Who <em>we are.</em></h2>
          <p>Most organisations juggle a film house, an agency, a PR firm, a designer, a printer, a web developer and an events company. With Redon Films it is one brief and one team, taking an idea from strategy to screen, to paper, to the room.</p>
          <p>We are filmmakers, designers, producers and planners. Women, young creatives and persons with disabilities are part of how we see the work, of our crews and of the stories we tell.</p>
          <p><Rich text="We also own the press. Our Heidelberg 4-colour offset press and finishing line are in our own building, so [reports and publications](/services/printing-publication-design/) go from layout to finished copy without leaving us." /></p>
          <dl className="se-facts">
            <div><dt>Registered name</dt><dd>{site.legalName}</dd></div>
            <div><dt>Founded</dt><dd>2016</dd></div>
            <div><dt>Studio</dt><dd>{site.address}, Pakistan</dd></div>
            <div><dt>Projects</dt><dd>More than 1,500 in film, events and print</dd></div>
            <div><dt>Services</dt><dd><Link href="/services" className="se-a">Seven disciplines under one roof</Link></dd></div>
          </dl>
        </div>
      </section>

      <section className="section se-paper" aria-labelledby="who-h">
        <h2 id="who-h" className="h2">Who we <em>work with.</em></h2>
        <ul className="se-inc">{audiences.map(([n, t]) => <li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ul>
      </section>

      <section id="leadership" className="section" aria-labelledby="lead-h">
        <h2 id="lead-h" className="h2">Our <em>leadership.</em></h2>
        <ul className="se-people">
          {leadership.map((p) => (
            <li key={p.name} id={slugOf(p.name)}>
              {p.photo && <div className="se-person"><Image src={p.photo} alt={`${p.name}, ${p.role} of Redon Films`} fill sizes="(max-width: 700px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} /></div>}
              <h3>{p.name}</h3>
              <span className="label se-kick">{p.role}</span>
              <p>{p.profile ?? p.bio}</p>
            </li>
          ))}
        </ul>
        <Link href="/#team" className="underline-link">Meet the whole team →</Link>
      </section>

      <section className="section se-line se-two" aria-labelledby="where-h">
        <h2 id="where-h" className="h2">Where the work <em>has taken us.</em></h2>
        <dl className="se-facts">{places.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
      </section>

      <section className="section se-line" aria-labelledby="how-h">
        <h2 id="how-h" className="h2">From ideas <em>to impact.</em></h2>
        <ol className="se-how">{steps.map((s, i) => <li key={s.n}><span className="display" aria-hidden="true">{i + 1}</span><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol>
      </section>

      <section className="section se-line" aria-labelledby="proof-h">
        <div className="se-row"><h2 id="proof-h" className="h2">Projects that <em>speak for us.</em></h2><Link href="/work" className="underline-link">All work →</Link></div>
        <ProjectCards items={projectsBySlug(["apt-symposium-2026", "connecting-pakistan", "pta-annual-report"])} />
        <p className="se-clients"><strong>Clients and partners:</strong> {clients.join(", ")}.</p>
      </section>

      <Faqs faqs={[...faqs, ...companyFaqs]} title="Redon Films," em="in brief." />
      <ClosingCta />
    </>
  );
}
