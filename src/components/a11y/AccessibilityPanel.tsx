"use client";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { A11Y_DEFAULTS, A11Y_KEY, TEXT_STEPS, type A11ySettings } from "./settings";

type Toggle = Exclude<keyof A11ySettings, "text">;

const TOGGLES: { key: Toggle; label: string; hint: string; icon: React.ReactNode }[] = [
  { key: "contrast", label: "High contrast", hint: "Brighter text, darker background",
    icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></svg> },
  { key: "readable", label: "Readable font", hint: "Plain, easy-to-read letters",
    icon: <svg viewBox="0 0 24 24"><path d="M4 19 9.5 5h1L16 19M6.5 14h7" /><path d="M17 19v-6m0 0a2.5 2.5 0 1 1 3 2.4" /></svg> },
  { key: "spacing", label: "Text spacing", hint: "More room between lines and letters",
    icon: <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg> },
  { key: "links", label: "Highlight links", hint: "Underline and outline every link",
    icon: <svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg> },
  { key: "motion", label: "Stop animations", hint: "Pause motion, videos and smooth scroll",
    icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M10 9v6M14 9v6" /></svg> },
  { key: "gray", label: "Grayscale", hint: "Remove colour from the page",
    icon: <svg viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /></svg> },
  { key: "cursor", label: "Big cursor", hint: "A larger, easy-to-find pointer",
    icon: <svg viewBox="0 0 24 24"><path d="M5 3l13 7-6 1.5L9 18z" /></svg> },
  { key: "guide", label: "Reading guide", hint: "A line that follows your pointer",
    icon: <svg viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="4" rx="1" /><path d="M6 6h12M6 18h12" /></svg> },
];

// Settings live in localStorage; React reads them as an external store.
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const readRaw = () => { try { return localStorage.getItem(A11Y_KEY) || "{}"; } catch { return "{}"; } };
const parse = (raw: string): A11ySettings => {
  try { return { ...A11Y_DEFAULTS, ...JSON.parse(raw) }; } catch { return A11Y_DEFAULTS; }
};
function save(next: A11ySettings) {
  try {
    if (JSON.stringify(next) === JSON.stringify(A11Y_DEFAULTS)) localStorage.removeItem(A11Y_KEY);
    else localStorage.setItem(A11Y_KEY, JSON.stringify(next));
  } catch {}
  apply(next);
  listeners.forEach((fn) => fn());
}

function apply(s: A11ySettings) {
  const c = document.documentElement.classList;
  [1, 2, 3].forEach((n) => c.toggle(`a11y-t${n}`, s.text === n));
  TOGGLES.forEach(({ key }) => c.toggle(`a11y-${key}`, s[key]));
  // Lenis smooth scroll ignores wheel/touch inside [data-lenis-prevent], so this hands scrolling back to the browser.
  if (s.motion) document.body.setAttribute("data-lenis-prevent", "");
  else document.body.removeAttribute("data-lenis-prevent");
}

function pauseAutoplay() {
  document.querySelectorAll<HTMLVideoElement>("main video").forEach((v) => {
    if (v.muted && !v.paused) v.pause();
  });
}

export default function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const raw = useSyncExternalStore(subscribe, readRaw, () => "{}");
  const s = parse(raw);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const guide = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const pathname = usePathname();

  // Re-apply on mount (covers saved settings if the boot script could not run).
  useEffect(() => { apply(parse(readRaw())); }, []);

  // Pause muted autoplay videos when animations are off (also after page changes, and when new videos load).
  useEffect(() => {
    if (!s.motion) return;
    pauseAutoplay();
    const onPlay = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (v.muted && v.closest("main")) v.pause();
    };
    document.addEventListener("play", onPlay, true);
    const t = setTimeout(pauseAutoplay, 600);
    return () => { document.removeEventListener("play", onPlay, true); clearTimeout(t); };
  }, [s.motion, pathname]);

  // Reading guide follows the pointer.
  useEffect(() => {
    if (!s.guide) return;
    const move = (e: PointerEvent) => {
      if (guide.current) guide.current.style.transform = `translateY(${e.clientY}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [s.guide]);

  // Escape closes; focus moves into the panel on open and back to the button on close.
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [open]);

  const flip = useCallback((key: Toggle) => { const p = parse(readRaw()); save({ ...p, [key]: !p[key] }); }, []);
  const size = (d: number) => { const p = parse(readRaw()); save({ ...p, text: Math.min(3, Math.max(0, p.text + d)) as A11ySettings["text"] }); };
  const active = s.text > 0 || TOGGLES.some(({ key }) => s[key]);

  return (
    <div className="a11y">
      {s.guide && <div ref={guide} className="a11y-guide-line" aria-hidden="true" />}

      <button ref={btn} type="button" className="a11y-fab" onClick={() => setOpen((o) => !o)}
        aria-expanded={open} aria-controls="a11y-panel" aria-label="Accessibility options">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2" fill="currentColor" stroke="none" />
          <path d="M5 8.5c2.3.7 4.6 1 7 1s4.7-.3 7-1M12 9.5V14m0 0-3 6.5M12 14l3 6.5" />
        </svg>
        {active && <span className="a11y-dot" aria-hidden="true" />}
      </button>

      <div id="a11y-panel" ref={panel} className="a11y-panel" role="dialog" aria-modal="false" aria-labelledby={titleId}
        hidden={!open} data-lenis-prevent>
        <div className="a11y-head">
          <h2 id={titleId}>Accessibility</h2>
          <button type="button" className="a11y-close" onClick={() => { setOpen(false); btn.current?.focus(); }} aria-label="Close accessibility options">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <div className="a11y-size" role="group" aria-label="Text size">
          <span className="a11y-size-label">Text size</span>
          <div className="a11y-size-ctrl">
            <button type="button" onClick={() => size(-1)} disabled={s.text === 0} aria-label="Smaller text">A−</button>
            <output aria-live="polite">{TEXT_STEPS[s.text]}</output>
            <button type="button" onClick={() => size(1)} disabled={s.text === 3} aria-label="Larger text">A+</button>
          </div>
        </div>

        <div className="a11y-grid">
          {TOGGLES.map(({ key, label, hint, icon }) => (
            <button key={key} type="button" className="a11y-tile" aria-pressed={s[key]} onClick={() => flip(key)} title={hint}>
              <span className="a11y-icon" aria-hidden="true">{icon}</span>
              <span className="a11y-tile-label">{label}</span>
              <span className="a11y-check" aria-hidden="true" />
            </button>
          ))}
        </div>

        <button type="button" className="a11y-reset" onClick={() => save(A11Y_DEFAULTS)} disabled={!active}>
          Reset all settings
        </button>
        <p className="a11y-note">Your choices are saved on this device.</p>
      </div>
    </div>
  );
}
