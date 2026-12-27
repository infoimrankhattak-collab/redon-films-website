import Link from "next/link";
import { site, verticals } from "@/content/site";
import SocialIcons from "../SocialIcons";

// Option 1: the name as the picture. A giant REDON wordmark runs edge to edge at the very
// bottom, cut off by the page like a title card; the links sit calmly above it.
export default function FooterWordmark() {
  return (
    <footer className="fw">
      <div className="fw-top">
        <p className="fw-line">{site.positioning}</p>
        <nav className="fw-links" aria-label="Disciplines">{verticals.map((v) => <Link key={v.key} href={`/#v-${v.slug}`}>{v.name}</Link>)}</nav>
        <div className="fw-contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          <span>{site.address}</span>
          <SocialIcons size={18} button={42} gap={8} />
        </div>
      </div>
      <div className="fw-mark display" aria-hidden="true">Red<span className="fw-o">o<i /></span>n</div>
      <div className="fw-base"><span>© 2026 {site.legalName}</span><span>Islamabad / Worldwide</span></div>
    </footer>
  );
}
