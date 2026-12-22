import Image from "next/image";
import Link from "next/link";
import { site, verticals } from "@/content/site";
import SocialIcons from "../SocialIcons";

// Option 2: the end credits. Everything centred in one column like the credits after a film,
// roles on the left of the gutter and names on the right, ending on the logo.
export default function FooterCredits() {
  const rows: [string, React.ReactNode][] = [
    ...verticals.map((v) => [v.short, <Link key={v.key} href={`/#v-${v.slug}`}>{v.name}</Link>] as [string, React.ReactNode]),
    ["Studio", site.address],
    ["Email", <a key="e" href={`mailto:${site.email}`}>{site.email}</a>],
    ["Phone", <a key="p" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>],
  ];
  return (
    <footer className="fc">
      <span className="label fc-kick">A Redon Films production</span>
      <dl className="fc-list">
        {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <Image src="/images/redon-logo.png" alt="Redon Films" width={146} height={56} style={{ height: 56, width: "auto" }} />
      <SocialIcons size={18} button={42} gap={8} />
      <span className="fc-base">© 2026 {site.legalName} · Islamabad / Worldwide</span>
    </footer>
  );
}
