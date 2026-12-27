"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { goToSection, setLenis } from "@/lib/sections";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  const pathname = usePathname();

  // Smooth scrolling, once for the whole app.
  useEffect(() => {
    document.documentElement.classList.add("js");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Links to a section of the page we are already on. Links from other pages are handled below, once the new page is in place.
  useEffect(() => {
    let stop = () => {};
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const hash = url.hash;
      if (hash && !document.getElementById(decodeURIComponent(hash.slice(1)))) return;
      if (!hash && url.search !== location.search) return;
      e.preventDefault();
      stop();
      if (hash !== location.hash) history.pushState(null, "", url.pathname + url.search + hash);
      stop = goToSection(hash || "#top", false);
      if (!hash && !document.getElementById("top")) window.scrollTo(0, 0);
    };
    document.addEventListener("click", onClick, true);
    return () => { stop(); document.removeEventListener("click", onClick, true); };
  }, []);

  // Scroll reveals, re-run on every page.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (reduce) { gsap.set(el, { opacity: 1, y: 0 }); return; }
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-img-reveal]").forEach((el) => {
        if (reduce) return;
        gsap.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 6px)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 } });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        if (reduce) return;
        gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
    });
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    const stop = goToSection(location.hash, true);
    return () => { stop(); ctx.revert(); };
  }, [pathname]);

  return null;
}
