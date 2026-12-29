import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/site";
import type { Article } from "@/content/insights";
import type { Service } from "@/content/services";

type Card = { href: string; image: string; alt: string; label: string; title: string; text?: string };

function Cards({ items, as: H = "h3" }: { items: Card[]; as?: "h2" | "h3" }) {
  return (
    <ul className="se-cards">
      {items.map((c) => (
        <li key={c.href}>
          <Link href={c.href} className="se-card" data-cursor="view">
            <span className="se-card-pic"><Image src={c.image} alt={c.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectFit: "cover" }} /></span>
            <span className="label se-kick">{c.label}</span>
            <H className="se-card-t">{c.title}</H>
            {c.text && <p>{c.text}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const ProjectCards = ({ items }: { items: Project[] }) => (
  <Cards items={items.map((p) => ({ href: `/work/${p.slug}/`, image: p.image, alt: p.imageAlt, label: p.client, title: p.name, text: p.summary }))} />
);
export const ServiceCards = ({ items }: { items: Service[] }) => (
  <Cards items={items.map((s) => ({ href: `/services/${s.slug}/`, image: s.image, alt: s.imageAlt, label: "Service", title: s.name, text: s.description }))} />
);
export const ArticleCards = ({ items, as }: { items: Article[]; as?: "h2" | "h3" }) => (
  <Cards as={as} items={items.map((a) => ({ href: `/insights/${a.slug}/`, image: a.image, alt: a.imageAlt, label: a.topic, title: a.title, text: a.description }))} />
);
