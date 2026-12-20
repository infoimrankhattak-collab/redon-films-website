"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { sections, tidy, imagePaths, validate, type Section } from "@/lib/admin/schema";
import { FieldEditor } from "./FieldEditor";
import { pending } from "./images";

type Me = { name: string | null; configured: boolean; missing: string[]; repo?: string; branch?: string };

async function api<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "x-redon-admin": "1", ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(body.error || `Request failed (${res.status})`), { status: res.status, problems: body.problems as string[] | undefined });
  return body as T;
}

export default function AdminApp() {
  const [me, setMe] = useState<Me | null>(null);

  useEffect(() => {
    // The site's custom cursor and smooth scroll don't belong here.
    document.documentElement.classList.remove("has-cursor", "lenis", "lenis-smooth");
    api<Me>("/api/admin/me").then(setMe).catch(() => setMe({ name: null, configured: false, missing: [] }));
  }, []);

  if (!me) return <div className="adm adm-center"><p>Loading…</p></div>;
  if (!me.name) return <Login me={me} onIn={(name) => api<Me>("/api/admin/me").then(setMe).catch(() => setMe({ ...me, name }))} />;
  return <Dashboard me={me} onOut={() => setMe({ ...me, name: null })} />;
}

function Login({ me, onIn }: { me: Me; onIn: (name: string) => void }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="adm adm-center">
      <form
        className="adm-login"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          try {
            const r = await api<{ name: string }>("/api/admin/login", { method: "POST", body: JSON.stringify({ name, password }) });
            onIn(r.name);
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/redon-logo.png" alt="Redon Films" className="adm-logo" />
        <h1>Website admin</h1>
        {!me.configured && me.missing.length > 0 && (
          <p className="adm-error">The admin isn&apos;t set up on this server yet. Missing settings: {me.missing.join(", ")}.</p>
        )}
        <label className="adm-label" htmlFor="adm-name">Your name</label>
        <input id="adm-name" className="adm-input" autoComplete="username" value={name} onChange={(e) => setName(e.target.value)} required />
        <label className="adm-label" htmlFor="adm-pass">Password</label>
        <input id="adm-pass" className="adm-input" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="adm-error">{error}</p>}
        <button className="adm-btn adm-primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}

type Loaded = { data: unknown; sha: string };
type Deploy = { commit: string; state: "pending" | "live" | "failed" | "unknown" | "slow"; url?: string; started: number };

function Dashboard({ me, onOut }: { me: Me; onOut: () => void }) {
  const [active, setActive] = useState<string>(sections[0].id);
  const [view, setView] = useState<"edit" | "history">("edit");
  const [dirty, setDirty] = useState(false);
  const [deploy, setDeploy] = useState<Deploy | null>(null);
  const section = sections.find((s) => s.id === active)!;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // After a save, watch the hosting rebuild until the change is live.
  useEffect(() => {
    if (!deploy || deploy.state !== "pending") return;
    const t = setTimeout(async () => {
      if (Date.now() - deploy.started > 8 * 60_000) {
        setDeploy((d) => (d && d.commit === deploy.commit ? { ...d, state: "slow" } : d));
        return;
      }
      try {
        const s = await api<{ state: Deploy["state"]; url?: string }>(`/api/admin/status?sha=${deploy.commit}`);
        setDeploy((d) => (d && d.commit === deploy.commit ? { ...d, state: s.state === "unknown" ? "pending" : s.state, url: s.url } : d));
      } catch {
        setDeploy((d) => (d ? { ...d } : d));
      }
    }, 10_000);
    return () => clearTimeout(t);
  }, [deploy]);

  const go = (id: string, v: "edit" | "history" = "edit") => {
    if (dirty && !window.confirm("You have unsaved changes. Leave them?")) return;
    setDirty(false);
    setActive(id);
    setView(v);
  };

  return (
    <div className="adm adm-shell">
      <aside className="adm-side">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/redon-logo.png" alt="Redon Films" className="adm-logo" />
        <nav aria-label="Sections">
          {sections.map((s) => (
            <button key={s.id} type="button" className={`adm-nav${view === "edit" && s.id === active ? " is-on" : ""}`} onClick={() => go(s.id)}>
              {s.title}
            </button>
          ))}
          <button type="button" className={`adm-nav${view === "history" ? " is-on" : ""}`} onClick={() => go(active, "history")}>
            Recent changes
          </button>
        </nav>
        <div className="adm-side-foot">
          <a href="/" target="_blank" rel="noreferrer">View website ↗</a>
          <span>Signed in as <strong>{me.name}</strong></span>
          <button
            type="button"
            className="adm-link"
            onClick={async () => {
              if (dirty && !window.confirm("You have unsaved changes. Sign out anyway?")) return;
              await api("/api/admin/logout", { method: "POST" }).catch(() => {});
              onOut();
            }}
          >
            Sign out
          </button>
        </div>
      </aside>
      <div className="adm-main">
        {deploy && <DeployBar deploy={deploy} onClose={() => setDeploy(null)} />}
        {view === "history" ? (
          <History />
        ) : (
          <SectionEditor
            key={section.id}
            section={section}
            onDirty={setDirty}
            onSaved={(commit) => setDeploy({ commit, state: "pending", started: Date.now() })}
          />
        )}
      </div>
    </div>
  );
}

function DeployBar({ deploy, onClose }: { deploy: Deploy; onClose: () => void }) {
  const text =
    deploy.state === "live"
      ? "Your change is live on the website."
      : deploy.state === "failed"
        ? "Saved, but the website rebuild failed. Ask your web developer to check the build."
        : deploy.state === "slow"
          ? "Saved. The rebuild is taking longer than usual; check the site in a few minutes."
          : "Saved. The website is rebuilding and your change will be live in about two minutes.";
  return (
    <div className={`adm-deploy is-${deploy.state}`} role="status">
      <span>{text}</span>
      {deploy.state === "live" && <a href="/" target="_blank" rel="noreferrer">Open the site ↗</a>}
      <button type="button" className="adm-link" onClick={onClose} aria-label="Dismiss">✕</button>
    </div>
  );
}

function SectionEditor({ section, onDirty, onSaved }: { section: Section; onDirty: (d: boolean) => void; onSaved: (commit: string) => void }) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [draft, setDraft] = useState<unknown>(null);
  const [error, setError] = useState("");
  const [problems, setProblems] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState("");
  const original = useMemo(() => (loaded ? JSON.stringify(loaded.data) : ""), [loaded]);

  const load = useCallback(async () => {
    try {
      const r = await api<Loaded>(`/api/admin/content/${section.id}`);
      setError("");
      setLoaded(r);
      setDraft(r.data);
      onDirty(false);
    } catch (e) {
      setError((e as Error).message);
    }
  }, [section.id, onDirty]);

  useEffect(() => {
    let live = true;
    api<Loaded>(`/api/admin/content/${section.id}`)
      .then((r) => {
        if (!live) return;
        setLoaded(r);
        setDraft(r.data);
      })
      .catch((e) => live && setError((e as Error).message));
    return () => {
      live = false;
    };
  }, [section.id]);

  const change = (v: unknown) => {
    setDraft(v);
    setProblems([]);
    onDirty(JSON.stringify(v) !== original);
  };
  const isDirty = draft !== null && JSON.stringify(draft) !== original;

  const save = async () => {
    if (!loaded) return;
    const clean = tidy(section.root, draft);
    const found: string[] = [];
    validate(section.root, clean, "", found);
    if (found.length) {
      setProblems(found);
      return;
    }
    const used = new Set<string>();
    imagePaths(section.root, clean, used);
    const uploads = [...used].filter((p) => pending.has(p)).map((path) => ({ path, base64: pending.get(path)!.base64 }));
    const size = uploads.reduce((n, u) => n + u.base64.length, 0);
    if (size > 4_000_000) {
      setError("That's too many new images to save at once. Save after adding two or three images at a time.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const r = await api<{ commit?: string; sha: string; data?: unknown; unchanged?: boolean }>(`/api/admin/content/${section.id}`, {
        method: "PUT",
        body: JSON.stringify({ data: clean, sha: loaded.sha, uploads, summary: note }),
      });
      const data = r.data ?? clean;
      setLoaded({ data, sha: r.sha });
      setDraft(data);
      setNote("");
      onDirty(false);
      if (r.commit) onSaved(r.commit);
    } catch (e) {
      const err = e as Error & { problems?: string[] };
      setError(err.message);
      if (err.problems) setProblems(err.problems);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="adm-section">
      <header className="adm-head">
        <div>
          <h1>{section.title}</h1>
          <p>{section.intro} <a href={section.view} target="_blank" rel="noreferrer">See it on the site ↗</a></p>
        </div>
      </header>

      {error && (
        <div className="adm-alert" role="alert">
          <p>{error}</p>
          {!loaded && <button type="button" className="adm-btn" onClick={load}>Try again</button>}
        </div>
      )}
      {problems.length > 0 && (
        <div className="adm-alert" role="alert">
          <p>Please fix these before saving:</p>
          <ul>{problems.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}

      {!loaded && !error && <p className="adm-muted">Loading…</p>}
      {loaded && draft !== null && <FieldEditor field={section.root} value={draft} onChange={change} />}

      {loaded && (
        <div className={`adm-savebar${isDirty ? " is-dirty" : ""}`}>
          <span className="adm-muted">{isDirty ? "You have unsaved changes." : "No unsaved changes."}</span>
          <input
            className="adm-input adm-note"
            placeholder="What did you change? (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            disabled={!isDirty}
            aria-label="What did you change?"
          />
          <button
            type="button"
            className="adm-btn adm-btn-quiet"
            disabled={!isDirty || saving}
            onClick={() => {
              if (!window.confirm("Throw away your unsaved changes?")) return;
              setDraft(loaded.data);
              setProblems([]);
              onDirty(false);
            }}
          >
            Discard
          </button>
          <button type="button" className="adm-btn adm-primary" disabled={!isDirty || saving} onClick={save}>
            {saving ? "Publishing…" : "Save and publish"}
          </button>
        </div>
      )}
    </section>
  );
}

function History() {
  const [items, setItems] = useState<{ sha: string; message: string; date: string; url: string }[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api<{ items: typeof items }>("/api/admin/history").then((r) => setItems(r.items)).catch((e) => setError(e.message));
  }, []);
  return (
    <section className="adm-section">
      <header className="adm-head">
        <div>
          <h1>Recent changes</h1>
          <p>The last 15 saves to the website content, newest first. Your web developer can undo any of them.</p>
        </div>
      </header>
      {error && <div className="adm-alert"><p>{error}</p></div>}
      {!items && !error && <p className="adm-muted">Loading…</p>}
      {items && (
        <ol className="adm-history">
          {items.map((c) => {
            const [title, ...rest] = c.message.split("\n");
            const by = rest.join(" ").match(/admin by (.+?)\./)?.[1];
            return (
              <li key={c.sha}>
                <strong>{title}</strong>
                <span className="adm-muted">
                  {by ? `${by} · ` : "Developer · "}
                  {new Date(c.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
