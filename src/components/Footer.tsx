import Image from "next/image";
import Link from "next/link";
import { site, verticals } from "@/content/site";
import SocialIcons from "./SocialIcons";
import FooterArt from "./FooterArt";

export default function Footer() {
  return (
    <footer className="ft">
      <FooterArt />
      <div className="ft-cols">
        <div className="ft-col">
          <Image src="/images/redon-logo.png" alt="Redon Films" width={146} height={56} style={{ height: 52, width: "auto", marginBottom: 10 }} />
          <span>{site.positioning}</span>
        </div>
        <div className="ft-col">
          <span className="label ft-h">What we do</span>
          {verticals.map((v) => <Link key={v.key} href={`/#v-${v.slug}`}><b>{v.key}</b> {v.name}</Link>)}
        </div>
        <div className="ft-col">
          <span className="label ft-h">Studio</span>
          <span>{site.address}</span>
          <Link href="/contact">Contact us</Link>
          <div style={{ marginTop: 12, color: "var(--bone)" }}><SocialIcons size={20} button={46} gap={10} /></div>
        </div>
      </div>
      <div className="ft-base"><span>© 2026 {site.legalName}</span><span>Islamabad / Worldwide</span></div>
    </footer>
  );
}
