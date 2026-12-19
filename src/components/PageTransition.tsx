"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// On every navigation after the first, a red curtain with Redon's dot lifts off the new page.
export default function PageTransition() {
  const path = usePathname();
  const first = useRef(true);
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const c = el.current; if (!c) return;
    c.classList.remove("is-on"); void c.offsetWidth; c.classList.add("is-on");
    const main = document.querySelector("main");
    main?.classList.remove("pt-page"); void main?.offsetWidth; main?.classList.add("pt-page");
  }, [path]);
  return <div ref={el} className="pt-curtain" aria-hidden="true"><span className="pt-dot" /></div>;
}
