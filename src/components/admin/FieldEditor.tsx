"use client";
import { useId, useRef, useState } from "react";
import type { Field } from "@/lib/admin/schema";
import { slugify } from "@/lib/admin/schema";
import { prepareImage, previewSrc, youtubeId } from "./images";

type Obj = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

export function FieldEditor({
  field,
  value,
  onChange,
  context,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
  /** The object this field sits in (for image names and slug sources). */
  context?: Obj;
}) {
  const id = useId();

  if (field.kind === "group") {
    return <GroupEditor fields={field.fields} value={(value as Obj) ?? {}} onChange={onChange} legend={field.key ? field.label : undefined} />;
  }
  if (field.kind === "list") return <ListEditor field={field} value={Array.isArray(value) ? value : []} onChange={onChange} />;

  const label = (
    <label htmlFor={id} className="adm-label">
      {field.label}
      {field.required && <span className="adm-req" aria-hidden> *</span>}
    </label>
  );
  const help = field.help && <p className="adm-help">{field.help}</p>;

  switch (field.kind) {
    case "text": case "email": case "url": case "slug": case "nullableText":
      return (
        <div className="adm-field">
          {label}
          <input
            id={id}
            className="adm-input"
            type={field.kind === "email" ? "email" : field.kind === "url" ? "url" : "text"}
            value={str(value)}
            placeholder={field.placeholder}
            onChange={(e) => {
              const v = e.target.value;
              onChange(field.kind === "nullableText" ? (v === "" ? null : v) : field.kind === "slug" ? v.toLowerCase().replace(/\s+/g, "-") : v);
            }}
          />
          {help}
        </div>
      );
    case "number":
      return (
        <div className="adm-field">
          {label}
          <input id={id} className="adm-input" type="number" value={str(value)} onChange={(e) => onChange(Number(e.target.value))} />
          {help}
        </div>
      );
    case "textarea":
      return (
        <div className="adm-field">
          {label}
          <textarea id={id} className="adm-input" rows={3} value={str(value)} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
          {help}
        </div>
      );
    case "lines": {
      const sep = field.paragraphs ? "\n\n" : "\n";
      const list = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div className="adm-field">
          {label}
          <textarea
            id={id}
            className="adm-input"
            rows={field.paragraphs ? 8 : Math.min(10, Math.max(3, list.length + 1))}
            value={list.join(sep)}
            onChange={(e) => onChange(e.target.value === "" ? [] : e.target.value.split(sep))}
          />
          {help}
        </div>
      );
    }
    case "checkbox":
      return (
        <div className="adm-field adm-check">
          <input id={id} type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
          <label htmlFor={id}>{field.label}</label>
          {help}
        </div>
      );
    case "select":
      return (
        <div className="adm-field">
          {label}
          <select id={id} className="adm-input" value={str(value)} onChange={(e) => onChange(e.target.value)}>
            {field.options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {help}
        </div>
      );
    case "multi": {
      const set = new Set(Array.isArray(value) ? (value as string[]) : []);
      return (
        <fieldset className="adm-field adm-multi">
          <legend className="adm-label">{field.label}</legend>
          <div className="adm-chips">
            {field.options.map((o) => (
              <label key={o.value} className={`adm-chip${set.has(o.value) ? " is-on" : ""}`}>
                <input
                  type="checkbox"
                  checked={set.has(o.value)}
                  onChange={(e) => {
                    const next = new Set(set);
                    if (e.target.checked) next.add(o.value); else next.delete(o.value);
                    onChange(field.options.map((x) => x.value).filter((v) => next.has(v)));
                  }}
                />
                {o.label}
              </label>
            ))}
          </div>
          {help}
        </fieldset>
      );
    }
    case "youtube": {
      const v = str(value);
      return (
        <div className="adm-field">
          {label}
          <input
            id={id}
            className="adm-input"
            value={v}
            placeholder="https://www.youtube.com/watch?v=…"
            onChange={(e) => onChange(youtubeId(e.target.value))}
          />
          {help}
          {/^[A-Za-z0-9_-]{11}$/.test(v) && (
            <a className="adm-yt" href={`https://www.youtube.com/watch?v=${v}`} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${v}/mqdefault.jpg`} alt="" />
              <span>Open on YouTube</span>
            </a>
          )}
        </div>
      );
    }
    case "image":
      return <ImageField field={field} id={id} value={str(value)} onChange={onChange} context={context} label={label} help={help} />;
  }
}

function ImageField({
  field, id, value, onChange, context, label, help,
}: {
  field: Extract<Field, { kind: "image" }>;
  id: string;
  value: string;
  onChange: (v: unknown) => void;
  context?: Obj;
  label: React.ReactNode;
  help: React.ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const name = str(context?.name || context?.title || context?.client || field.folder);

  return (
    <div className="adm-field">
      {label}
      <div className="adm-image">
        <div className="adm-image-box">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewSrc(value)} alt="" />
          ) : (
            <span>No image</span>
          )}
        </div>
        <div className="adm-image-actions">
          <input
            ref={input}
            id={id}
            type="file"
            accept="image/*"
            hidden
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setBusy(true);
              setError("");
              try {
                const img = await prepareImage(file, field.folder, name);
                onChange(field.dims ? { __image: img.path, w: img.w, h: img.h } : img.path);
              } catch (err) {
                setError(err instanceof Error ? err.message : "Couldn't read that image.");
              } finally {
                setBusy(false);
              }
            }}
          />
          <button type="button" className="adm-btn" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? "Preparing…" : value ? "Replace image" : "Choose image"}
          </button>
          {value && field.optional && (
            <button type="button" className="adm-btn adm-btn-quiet" onClick={() => onChange("")}>Remove</button>
          )}
          {value && <code className="adm-path">{value}</code>}
        </div>
      </div>
      {error && <p className="adm-error">{error}</p>}
      {help}
    </div>
  );
}

export function GroupEditor({
  fields, value, onChange, legend,
}: {
  fields: Field[];
  value: Obj;
  onChange: (v: Obj) => void;
  legend?: string;
}) {
  const set = (f: Field, v: unknown) => {
    const next: Obj = { ...value };
    // Image fields with dimensions also fill in width and height.
    if (f.kind === "image" && f.dims && v && typeof v === "object" && "__image" in v) {
      const img = v as { __image: string; w: number; h: number };
      next[f.key] = img.__image;
      next[f.dims[0]] = img.w;
      next[f.dims[1]] = img.h;
    } else {
      next[f.key] = v;
    }
    // Keep link names in step with their source while they still match.
    for (const s of fields) {
      if (s.kind === "slug" && s.from === f.key) {
        const old = str(value[s.key]);
        if (!old || old === slugify(str(value[f.key]))) next[s.key] = slugify(str(v));
      }
    }
    onChange(next);
  };
  const body = fields.map((f) => <FieldEditor key={f.key} field={f} value={value[f.key]} onChange={(v) => set(f, v)} context={value} />);
  if (!legend) return <div className="adm-group">{body}</div>;
  return (
    <fieldset className="adm-group adm-group-box">
      <legend>{legend}</legend>
      {body}
    </fieldset>
  );
}

function ListEditor({
  field, value, onChange,
}: {
  field: Extract<Field, { kind: "list" }>;
  value: unknown[];
  onChange: (v: unknown[]) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState("");
  const items = value as Obj[];
  const update = (i: number, v: Obj) => onChange(items.map((x, j) => (j === i ? v : x)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    if (open === i) setOpen(j);
    else if (open === j) setOpen(i);
  };
  const remove = (i: number) => {
    const name = str(items[i][field.titleKey]) || "this item";
    if (!window.confirm(`Delete ${name}? You can still discard all changes before saving.`)) return;
    onChange(items.filter((_, j) => j !== i));
    setOpen(null);
  };
  const duplicate = (i: number) => {
    const copy: Obj = JSON.parse(JSON.stringify(items[i]));
    copy[field.titleKey] = `${str(copy[field.titleKey])} (copy)`;
    if (field.unique) copy[field.unique] = `${str(copy[field.unique])}-copy`;
    const next = [...items];
    next.splice(i + 1, 0, copy);
    onChange(next);
    setOpen(i + 1);
  };
  const add = () => {
    onChange([...items, JSON.parse(JSON.stringify(field.blank))]);
    setOpen(items.length);
    requestAnimationFrame(() => document.getElementById(`${field.key || "root"}-item-${items.length}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const q = filter.trim().toLowerCase();

  return (
    <div className={`adm-list${field.key ? " adm-list-nested" : ""}`}>
      {field.key && <h3 className="adm-list-title">{field.label}</h3>}
      {items.length > 8 && (
        <input className="adm-input adm-filter" placeholder={`Search ${field.label.toLowerCase()}…`} value={filter} onChange={(e) => setFilter(e.target.value)} />
      )}
      <ol className="adm-cards">
        {items.map((item, i) => {
          const title = str(item[field.titleKey]);
          const sub = field.subtitleKey ? str(item[field.subtitleKey]) : "";
          if (q && !`${title} ${sub}`.toLowerCase().includes(q)) return null;
          const isOpen = open === i;
          const thumb = field.thumbKey ? str(item[field.thumbKey]) : "";
          return (
            <li key={i} id={`${field.key || "root"}-item-${i}`} className={`adm-card${isOpen ? " is-open" : ""}`}>
              <div className="adm-card-head">
                <button type="button" className="adm-card-toggle" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                  {field.thumbKey && (
                    <span className="adm-thumb">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {thumb && <img src={previewSrc(thumb)} alt="" />}
                    </span>
                  )}
                  <span className="adm-card-text">
                    <strong>{title || <em>Untitled</em>}</strong>
                    {sub && <span>{sub}</span>}
                  </span>
                  <span className="adm-card-chev" aria-hidden>{isOpen ? "▴" : "▾"}</span>
                </button>
                <div className="adm-card-tools">
                  <button type="button" title="Move up" aria-label={`Move ${title} up`} onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                  <button type="button" title="Move down" aria-label={`Move ${title} down`} onClick={() => move(i, 1)} disabled={i === items.length - 1}>↓</button>
                  <button type="button" title="Duplicate" aria-label={`Duplicate ${title}`} onClick={() => duplicate(i)}>⧉</button>
                  <button type="button" title="Delete" aria-label={`Delete ${title}`} className="adm-danger" onClick={() => remove(i)}>✕</button>
                </div>
              </div>
              {isOpen && (
                <div className="adm-card-body">
                  <GroupEditor fields={field.item} value={item} onChange={(v) => update(i, v)} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <button type="button" className="adm-btn adm-add" onClick={add}>+ {field.addLabel}</button>
    </div>
  );
}
