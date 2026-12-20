"use client";

// Floating chat assistant. Answers with Claude through /api/chat when it is set up
// (ANTHROPIC_API_KEY on Vercel), otherwise with built-in answers from the site content.
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { site, projects } from "@/content/site";
import { localAnswer, suggestions, type LocalAnswer } from "./knowledge";
import s from "./ChatBot.module.css";

type Msg = { role: "user" | "assistant"; content: string; links?: LocalAnswer["links"] };

const GREETING: Msg = {
  role: "assistant",
  content: "Hi! I'm the Redon Films assistant. Ask me about our services, our work, the team, or how to start a project.",
};
const STORE = "redon-chat";

// Turns page paths, web links, emails and phone numbers in a reply into links.
const TOKEN = /(https?:\/\/[^\s)]+[^\s).,!?]|[\w.+-]+@[\w-]+\.[\w.]+\w|\+92[\d\s]{10,13}\d|(?<![\w/])\/(?:work(?:\/[a-z0-9-]+)?|contact|#[a-z0-9-]+)(?![\w/-]))/gi;
function pathLabel(path: string) {
  if (path === "/contact") return "Contact";
  if (path === "/work") return "Work";
  const p = projects.find((x) => path === `/work/${x.slug}`);
  return p ? p.name : path;
}
function linkify(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const t = m[0];
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (t.startsWith("/")) out.push(<Link key={i} href={t}>{pathLabel(t)}</Link>);
    else if (t.includes("@")) out.push(<a key={i} href={`mailto:${t}`}>{t}</a>);
    else if (t.startsWith("+")) out.push(<a key={i} href={`tel:${t.replace(/\s/g, "")}`}>{t}</a>);
    else out.push(<a key={i} href={t} target="_blank" rel="noopener noreferrer">{t}</a>);
    last = i + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  // Keep the conversation while the visitor moves between pages. (The panel starts
  // closed, so restoring it here can't cause a hydration mismatch.)
  const [msgs, setMsgs] = useState<Msg[]>(() => {
    try {
      const saved = typeof window !== "undefined" && sessionStorage.getItem(STORE);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [GREETING];
  });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const aiOff = useRef(false); // set once the AI endpoint is missing or not configured
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-30))); } catch {}
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); launcherRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setInput("");
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(history);
    setBusy(true);

    const fallback = () => {
      const a = localAnswer(q);
      setMsgs([...history, { role: "assistant", content: a.text, links: a.links }]);
    };

    try {
      if (aiOff.current) return fallback();
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.filter((m, i) => !(i === 0 && m.role === "assistant")).map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        if (res.status !== 429) aiOff.current = true; // 404 on static hosting, 503 with no key
        return fallback();
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let text = "";
      setMsgs([...history, { role: "assistant", content: "" }]);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += dec.decode(value, { stream: true });
        if (text.includes("\u0000ERROR")) return fallback();
        setMsgs([...history, { role: "assistant", content: text }]);
      }
      if (!text.trim()) fallback();
    } catch {
      fallback();
    } finally {
      setBusy(false);
    }
  }

  const showSuggestions = msgs.length === 1 && !busy;

  return (
    <div className={s.root} data-lenis-prevent>
      {open && (
        <section id="redon-chat" className={s.panel} role="dialog" aria-modal="false" aria-labelledby="redon-chat-title">
          <header className={s.head}>
            <div>
              <h2 id="redon-chat-title" className={s.title}>Ask Redon</h2>
              <p className={s.sub}>Questions about our work and services. For a quote, <Link href="/contact" onClick={() => setOpen(false)}>send a brief</Link>.</p>
            </div>
            <button type="button" className={s.close} onClick={() => { setOpen(false); launcherRef.current?.focus(); }} aria-label="Close chat">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </header>

          <div ref={logRef} className={s.log} role="log" aria-live="polite" aria-relevant="additions" tabIndex={0} aria-label="Conversation">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? s.user : s.bot}>
                <span className="sr-only">{m.role === "user" ? "You: " : "Redon: "}</span>
                {m.content ? m.content.split("\n").map((line, j) => <Fragment key={j}>{j > 0 && <br />}{linkify(line)}</Fragment>) : <span className={s.dots} aria-label="Typing"><i /><i /><i /></span>}
                {m.links && (
                  <span className={s.links}>
                    {m.links.map((l) => l.href.startsWith("/")
                      ? <Link key={l.href} href={l.href}>{l.label} →</Link>
                      : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
                  </span>
                )}
              </div>
            ))}
            {busy && msgs[msgs.length - 1].role === "user" && (
              <div className={s.bot}><span className={s.dots} aria-label="Typing"><i /><i /><i /></span></div>
            )}
            {showSuggestions && (
              <div className={s.chips}>
                {suggestions.map((q) => <button key={q} type="button" onClick={() => ask(q)}>{q}</button>)}
              </div>
            )}
          </div>

          <form className={s.form} onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <label htmlFor="redon-chat-input" className="sr-only">Your question</label>
            <textarea
              id="redon-chat-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={1000}
              placeholder="Type your question…"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }}
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </form>
          <p className={s.foot}>Answers can be wrong. For anything important, <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp the team</a>.</p>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={s.launcher}
        aria-label={open ? "Close chat" : "Ask Redon: open chat"}
        aria-expanded={open}
        aria-controls="redon-chat"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        )}
        <span className={s.launchLabel} aria-hidden="true">{open ? "Close" : "Ask Redon"}</span>
      </button>
    </div>
  );
}
