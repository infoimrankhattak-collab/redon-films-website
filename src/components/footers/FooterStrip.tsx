import Image from "next/image";
import Link from "next/link";
import { site, verticals } from "@/content/site";
import SocialIcons from "../SocialIcons";

// Option 4: the film strip. The footer is a strip of film with sprocket holes along both edges,
// split into frames: the studio, the seven disciplines and how to reach us.
export default function FooterStrip() {
  return (
    <footer className="fs">
      <div className="fs-holes" aria-hidden="true" />
      <div className="fs-frames">
        <div className="fs-frame">
          <span className="fs-no label">Frame 01</span>
          <Image src="/images/redon-logo.png" alt="Redon Films" width={146} height={56} style={{ height: 52, width: "auto" }} />
          <span>{site.positioning}</span>
        </div>
        <nav className="fs-frame" aria-label="Disciplines">
          <span className="fs-no label">Frame 02 · What we do</span>
          {verticals.map((v) => <Link key={v.key} href={`/#v-${v.slug}`}><b>{v.key}</b> {v.name}</Link>)}
        </nav>
        <div className="fs-frame">
          <span className="fs-no label">Frame 03 · Studio</span>
          <span>{site.address}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          <SocialIcons size={18} button={42} gap={8} />
        </div>
      </div>
      <div className="fs-holes" aria-hidden="true" />
      <div className="fs-base"><span>© 2026 {site.legalName}</span><span>Islamabad / Worldwide</span></div>
    </footer>
  );
}
