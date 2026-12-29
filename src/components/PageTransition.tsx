"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/nav";

// On every navigation after the first, a red curtain with Redon's dot lifts off the new page.
export default function PageTransition() {
  const path = usePathname();
  const first = useRef(true);
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    nav.moved = true;
    const c = el.current; if (!c) return;
    c.classList.remove("is-on"); void c.offsetWidth; c.classList.add("is-on");
    const main = document.querySelector("main");
    main?.classList.remove("pt-page");
    // The contact overlay brings its own entrance. Fading <main> would trap it under the header while it runs.
    if (!main || path.replace(/\/$/, "") === "/contact") return;
    void main.offsetWidth; main.classList.add("pt-page");
    const done = () => main.classList.remove("pt-page");
    main.addEventListener("animationend", done, { once: true });
  }, [path]);
  return <div ref={el} className="pt-curtain" aria-hidden="true"><span className="pt-dot" /></div>;
}
