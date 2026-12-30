import type { Crumb } from "@/lib/seo";
import Breadcrumbs from "./Breadcrumbs";

// The opening of the About, Services and Insights pages: where you are, one headline and a direct answer.
export default function PageHead({ trail, label, title, em, children }: { trail: Crumb[]; label: string; title: string; em: string; children: React.ReactNode }) {
  return (
    <header className="se-head">
      <Breadcrumbs trail={trail} />
      <h1><span className="label se-kick">{label}</span><span className="wp-title display">{title}<br /><span>{em}</span></span></h1>
      {children}
    </header>
  );
}
