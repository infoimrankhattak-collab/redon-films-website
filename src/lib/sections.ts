import type Lenis from "lenis";

// One place that knows how to take the visitor to a section of a page, from a click or from a link that lands on it.
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };

/** Fired before scrolling to #v-print, #v-film and so on, so the disciplines section can open that one. */
export const DISCIPLINE = "rf:discipline";

const GAP = 20;

function find(id: string): HTMLElement | null {
  const el = document.getElementById(id);
  // On larger screens the disciplines are a list beside a preview, so bring both into view, not just the row.
  const row = el?.closest<HTMLElement>(".sv-item");
  const grid = row?.closest<HTMLElement>(".sv-grid");
  if (row && grid && getComputedStyle(grid.querySelector(".sv-panel")!).display !== "none") return grid;
  return el;
}

function scroll(el: HTMLElement, jump: boolean) {
  if (lenis) { lenis.resize(); lenis.scrollTo(el, { offset: -GAP, immediate: jump, force: true }); return; }
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - GAP, behavior: "auto" });
}

/** Go to a section. Returns a function that cancels any follow-up corrections. */
export function goToSection(hash: string, jump: boolean): () => void {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id || !document.getElementById(id)) return () => {};

  const timers: number[] = [];
  const stop = () => { timers.forEach(clearTimeout); inputs.forEach((n) => window.removeEventListener(n, stop)); };
  const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  const go = (j: boolean) => { const el = find(id); if (el && Math.abs(el.getBoundingClientRect().top - GAP) > 3) scroll(el, j); };
  timers.push(window.setTimeout(() => {
    // After the wait, so a page that has only just arrived is already listening.
    if (id.startsWith("v-")) window.dispatchEvent(new CustomEvent(DISCIPLINE, { detail: id.slice(2) }));
    window.requestAnimationFrame(() => go(jump));
    // Pictures and pinned sections above can still change the height, so correct the landing, unless the visitor has taken over.
    inputs.forEach((n) => window.addEventListener(n, stop, { passive: true }));
    (jump ? [250, 800, 1600] : [1700]).forEach((ms) => timers.push(window.setTimeout(() => go(jump), ms)));
    timers.push(window.setTimeout(stop, 2000));
  }, 60));
  return stop;
}
