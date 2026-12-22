"use client";
import Link from "next/link";
import { useState } from "react";
import { ReelBg, ReelModal, PlayIcon } from "./shared";

// Option 6: a streaming-style title page. The reel plays as the backdrop with a big title, a one-line synopsis and Play / More info, like a new release.
export default function Billboard() {
  const [open, setOpen] = useState(false);
  return (
    <section className="bb" aria-label="Showreel">
      <ReelBg className="bb-bg" />
      <span className="bb-shade" aria-hidden="true" />
      <div className="bb-copy">
        <span className="bb-tag"><b>RF</b> Original</span>
        <h2 className="display bb-h">The Reel</h2>
        <p className="bb-meta"><span className="bb-new">New</span><span>2026</span><span className="bb-box">HD</span><span>2 min</span><span>Documentary · Campaigns · Events · Design</span></p>
        <p className="bb-syn">Ten years of films, stages and pages from Redon Films, cut into two minutes. Villages, symposiums, campaigns and the people in them.</p>
        <div className="bb-btns">
          <button type="button" className="bb-play" onClick={() => setOpen(true)}><PlayIcon size={20} /> Play</button>
          <Link href="/work" className="bb-info"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg> More info</Link>
        </div>
      </div>
      <span className="bb-rating label" aria-hidden="true">All ages</span>
      <ReelModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
