"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site, verticals } from "@/content/site";
import SocialIcons from "../SocialIcons";
import { disciplineHref } from "@/lib/disciplines";

// Option 3: through the viewfinder. The footer sits inside camera framing: corner marks,
// a blinking REC, and a running timecode that is the real time in Islamabad.
export default function FooterViewfinder() {
  const [tc, setTc] = useState("--:--:--:--");
  useEffect(() => {
    const tick = () => {
      const d = new Date(Date.now() + 5 * 3600e3);
      const f = String(Math.floor((d.getUTCMilliseconds() / 1000) * 25)).padStart(2, "0");
      setTc(`${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}:${String(d.getUTCSeconds()).padStart(2, "0")}:${f}`);
    };
    tick();
    const id = setInterval(tick, 40);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="fv">
      <div className="fv-frame">
        <i className="fv-c tl" /><i className="fv-c tr" /><i className="fv-c bl" /><i className="fv-c br" />
        <div className="fv-hud label"><span><b className="fv-rec" />Rec</span><span>Islamabad {tc}</span><span>4K · 25p</span></div>
        <div className="fv-cols">
          <div className="fv-col">
            <Image src="/images/redon-logo.png" alt="Redon Films" width={146} height={56} style={{ height: 52, width: "auto" }} />
            <span>{site.positioning}</span>
          </div>
          <nav className="fv-col" aria-label="Site">
            <span className="label fv-h">Explore</span>
            <Link href="/about">About Redon Films</Link>
            <Link href="/work">Our work</Link>
            <Link href="/services">All services</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
          <nav className="fv-col" aria-label="Disciplines">
            <span className="label fv-h">What we do</span>
            {verticals.map((v) => <Link key={v.key} href={disciplineHref(v.key)}><b>{v.key}</b> {v.name}</Link>)}
          </nav>
          <div className="fv-col">
            <span className="label fv-h">Studio</span>
            <span>{site.address}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <SocialIcons size={18} button={42} gap={8} />
          </div>
        </div>
        <div className="fv-hud fv-hud-b label"><span>© 2026 {site.legalName}</span><span className="fv-bat"><i /><i /><i /><i /></span></div>
      </div>
    </footer>
  );
}
