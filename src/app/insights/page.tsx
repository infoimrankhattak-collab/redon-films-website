import type { Metadata } from "next";
import ClosingCta from "@/components/m360/ClosingCta";
import { ArticleCards } from "@/components/seo/Cards";
import JsonLd from "@/components/seo/JsonLd";
import PageHead from "@/components/seo/PageHead";
import { articles } from "@/content/insights";
import { breadcrumbs, itemList, pageMeta, webPage } from "@/lib/seo";

const seo = {
  path: "/insights/",
  title: "Insights: Film, Video & Communications in Pakistan",
  description: "Practical guides from Redon Films on documentaries, corporate video, event coverage and communications in Pakistan, for people who commission this work.",
  image: "/images/work/ppf/digital-dera-conversation.jpg",
};
export const metadata: Metadata = pageMeta(seo);
const trail = [{ name: "Insights", path: seo.path }];

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={[webPage({ ...seo, type: "CollectionPage" }), breadcrumbs(trail), itemList("Insights by Redon Films", articles.map((a) => ({ name: a.title, path: `/insights/${a.slug}/` })))]} />
      <PageHead trail={trail} label="Insights" title="Notes from" em="the field.">
        <p className="se-answer">Practical guides for people who commission films, photography, events and campaigns in Pakistan. No jargon, and checklists you can use in your next meeting.</p>
      </PageHead>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Articles"><ArticleCards items={articles} as="h2" /></section>
      <ClosingCta />
    </>
  );
}
