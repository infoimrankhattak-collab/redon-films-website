import Link from "next/link";
import type { Crumb } from "@/lib/seo";

export default function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav className="se-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {trail.map((c, i) => (
          <li key={c.path}>{i === trail.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>
        ))}
      </ol>
    </nav>
  );
}
