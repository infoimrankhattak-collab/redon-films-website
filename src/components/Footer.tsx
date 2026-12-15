import Image from "next/image";
import { site } from "@/content/site";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer style={{ padding: "48px var(--pad)", display: "flex", flexWrap: "wrap", gap: "24px 48px", justifyContent: "space-between", fontSize: 14, color: "var(--muted)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
        <Image src="/images/redon-logo.png" alt="Redon Films" width={146} height={56} style={{ height: 56, width: "auto", marginBottom: 12 }} />
        <span>{site.address}</span>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <nav aria-label="Social" style={{ alignSelf: "flex-end", color: "var(--bone)" }}>
        <SocialIcons size={20} button={46} gap={10} />
      </nav>
      <span style={{ alignSelf: "flex-end" }}>© 2026 {site.legalName}</span>
    </footer>
  );
}
