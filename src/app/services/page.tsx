import type { Metadata } from "next";
import Link from "next/link";
import ClosingCta from "@/components/m360/ClosingCta";
import { ServiceCards } from "@/components/seo/Cards";
import JsonLd from "@/components/seo/JsonLd";
import PageHead from "@/components/seo/PageHead";
import Rich from "@/components/seo/Rich";
import { serviceBySlug, serviceGroups, services } from "@/content/services";
import { breadcrumbs, itemList, pageMeta, slugOf, webPage } from "@/lib/seo";

const seo = {
  path: "/services/",
  title: "Media Production & Creative Services in Islamabad",
  description: "Film, photography, branding, printing, websites, digital marketing, PR, events and training. See every service Redon Films offers from its Islamabad studio.",
  image: "/images/work/apt/main-stage-wide.jpg",
};
export const metadata: Metadata = pageMeta(seo);
const trail = [{ name: "Services", path: seo.path }];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[webPage({ ...seo, type: "CollectionPage" }), breadcrumbs(trail), itemList("Services by Redon Films", services.map((s) => ({ name: s.name, path: `/services/${s.slug}/` })))]} />
      <PageHead trail={trail} label="Services in Islamabad and across Pakistan" title="One studio," em="every medium.">
        <p className="se-answer">Redon Films is a 360° creative media house in Islamabad. We offer film and video production, photography, branding, printing, websites, digital marketing, strategic communications, events and training, and one team can deliver all of it from a single brief.</p>
      </PageHead>
      {serviceGroups.map((g) => (
        <section key={g.name} id={slugOf(g.name)} className="section se-group" aria-labelledby={`${slugOf(g.name)}-h`}>
          <div className="se-group-head">
            <h2 id={`${slugOf(g.name)}-h`} className="h2">{g.name}</h2>
            <p>{g.text}</p>
          </div>
          <ServiceCards items={g.slugs.flatMap((s) => serviceBySlug(s) ?? [])} />
          <ul className="se-tags">
            {g.slugs.flatMap((s) => serviceBySlug(s) ?? []).flatMap((s) => s.includes.map((i) => (
              <li key={s.slug + i.name}><Link href={`/services/${s.slug}#${slugOf(i.name)}`}>{i.name}</Link></li>
            )))}
          </ul>
        </section>
      ))}
      <section className="section se-paper">
        <div className="se-two">
          <h2 className="h2">Not sure which one <em>you need?</em></h2>
          <div className="se-text">
            <p><Rich text="Most projects need more than one. A report launch may need layout, printing, a short film, a stage and photographs, and it goes better when one team plans them together. Tell us what has to change and who needs to see it, and we will suggest the parts that help and leave out the rest." /></p>
            <p><Rich text="You can also see how services come together in [our work](/work/), or read our guide on [how to choose a production house in Pakistan](/insights/how-to-choose-a-production-house-in-pakistan/)." /></p>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
