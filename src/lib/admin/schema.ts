// What the admin panel can edit, and how each field is shown.
// Shared by the admin screens (to draw the forms) and the API (to check saves).

export type Option = { value: string; label: string };

type Base = {
  key: string;
  label: string;
  help?: string;
  /** Leave the key out of the saved file when it's empty. */
  optional?: boolean;
  /** Must not be empty. */
  required?: boolean;
  placeholder?: string;
};

export type Field =
  | (Base & { kind: "text" | "textarea" | "url" | "email" })
  | (Base & { kind: "nullableText" })
  | (Base & { kind: "number" })
  | (Base & { kind: "checkbox" })
  | (Base & { kind: "youtube" })
  | (Base & { kind: "slug"; from: string })
  | (Base & { kind: "lines"; paragraphs?: boolean })
  | (Base & { kind: "select"; options: Option[] })
  | (Base & { kind: "multi"; options: Option[] })
  | (Base & { kind: "image"; folder: string; dims?: [string, string] })
  | (Base & { kind: "group"; fields: Field[] })
  | (Base & {
      kind: "list";
      item: Field[];
      /** Which item key names each card. */
      titleKey: string;
      subtitleKey?: string;
      thumbKey?: string;
      addLabel: string;
      blank: Record<string, unknown>;
      /** A simple list of strings instead of objects. */
      strings?: boolean;
      unique?: string;
    });

export type Section = {
  id: string;
  title: string;
  file: string;
  intro: string;
  /** Where to see it on the site. */
  view: string;
  root: Field & ({ kind: "list" } | { kind: "group" });
};

const disciplineOptions: Option[] = [
  { value: "A", label: "Film & Video" },
  { value: "B", label: "Communications" },
  { value: "C", label: "Design & Branding" },
  { value: "D", label: "Printing" },
  { value: "E", label: "Digital" },
  { value: "F", label: "Events" },
  { value: "G", label: "Training" },
];

const statFields: Field[] = [
  { kind: "nullableText", key: "value", label: "Number", placeholder: "250+", help: "Leave empty to hide the whole numbers section until it's filled in." },
  { kind: "text", key: "label", label: "Label", required: true },
  { kind: "text", key: "note", label: "Small note", optional: true },
];

export const sections: Section[] = [
  {
    id: "projects",
    title: "Projects",
    file: "src/content/data/projects.json",
    intro: "Every project on the Work page, in order. Each one gets its own page at /work/<link name>.",
    view: "/work",
    root: {
      kind: "list",
      key: "",
      label: "Projects",
      titleKey: "name",
      subtitleKey: "client",
      thumbKey: "image",
      addLabel: "Add a project",
      unique: "slug",
      blank: {
        slug: "", disciplines: [], category: "Documentary", code: "", client: "", title: "", name: "",
        summary: "", body: [], tags: [], discipline: "", image: "", imageAlt: "",
      },
      item: [
        { kind: "text", key: "name", label: "Project name", required: true, placeholder: "The Jhuggiwala Story" },
        { kind: "slug", key: "slug", from: "name", label: "Link name", required: true, help: "Used in the address, like redonfilms.com/work/jhuggiwala. Lowercase letters, numbers and dashes. Changing it breaks old links." },
        { kind: "text", key: "client", label: "Client", required: true },
        { kind: "text", key: "title", label: "Headline", required: true, placeholder: "A village, reconnected." },
        { kind: "textarea", key: "summary", label: "Short summary", required: true, help: "One or two sentences, shown on cards." },
        { kind: "lines", key: "body", label: "Full story", paragraphs: true, help: "Leave a blank line between paragraphs." },
        { kind: "text", key: "quote", label: "Pull quote", optional: true },
        { kind: "image", key: "image", label: "Main image", folder: "work", required: true, help: "Landscape works best. Large photos are shrunk automatically." },
        { kind: "text", key: "imageAlt", label: "Image description", required: true, help: "Describes the image for blind visitors and Google." },
        { kind: "youtube", key: "youtubeId", label: "YouTube video", optional: true, help: "Paste the YouTube link." },
        { kind: "select", key: "category", label: "Category", options: [
          { value: "Documentary", label: "Documentary" }, { value: "Event", label: "Event" }, { value: "Design", label: "Design" },
        ] },
        { kind: "multi", key: "disciplines", label: "Media 360 disciplines used", options: disciplineOptions },
        { kind: "text", key: "discipline", label: "Discipline line", placeholder: "Event · Production · Report" },
        { kind: "lines", key: "tags", label: "Tags", help: "One per line." },
        { kind: "text", key: "code", label: "Reference code", placeholder: "RF / 006" },
        {
          kind: "list", key: "facts", label: "Key facts", optional: true, titleKey: "label", subtitleKey: "value",
          addLabel: "Add a fact", blank: { label: "", value: "" },
          item: [
            { kind: "text", key: "label", label: "Label", required: true, placeholder: "Dates" },
            { kind: "text", key: "value", label: "Value", required: true, placeholder: "13–15 Oct 2026" },
          ],
        },
        { kind: "checkbox", key: "featured", label: "Feature this project", optional: true },
      ],
    },
  },
  {
    id: "team",
    title: "Team",
    file: "src/content/data/team.json",
    intro: "The people in the team section of the homepage, in order.",
    view: "/#team",
    root: {
      kind: "list",
      key: "",
      label: "Team",
      titleKey: "name",
      subtitleKey: "role",
      thumbKey: "photo",
      addLabel: "Add a person",
      blank: { name: "", role: "", bio: "", focus: [] },
      item: [
        { kind: "text", key: "name", label: "Name", required: true },
        { kind: "text", key: "role", label: "Role", required: true },
        { kind: "image", key: "photo", label: "Photo", folder: "team", optional: true, help: "A portrait photo. Without one, initials are shown." },
        { kind: "textarea", key: "bio", label: "Short bio", required: true },
        { kind: "lines", key: "focus", label: "Focus areas", help: "One per line." },
      ],
    },
  },
  {
    id: "clients",
    title: "Clients",
    file: "src/content/data/clients.json",
    intro: "Client logos, the client name list, and the credits list on the Work page.",
    view: "/",
    root: {
      kind: "group",
      key: "",
      label: "Clients",
      fields: [
        {
          kind: "list", key: "logos", label: "Client logos", titleKey: "name", thumbKey: "src", addLabel: "Add a logo",
          blank: { name: "", src: "", w: 0, h: 0 },
          item: [
            { kind: "text", key: "name", label: "Client name", required: true },
            { kind: "image", key: "src", label: "Logo", folder: "clients", required: true, dims: ["w", "h"], help: "A PNG with a transparent background looks best." },
            { kind: "checkbox", key: "tonal", label: "Logo is dark or full colour (show it in white)", optional: true },
          ],
        },
        { kind: "lines", key: "names", label: "Client names", help: "One per line." },
        {
          kind: "list", key: "credits", label: "More credits (Work page)", titleKey: "client", subtitleKey: "what",
          addLabel: "Add a credit", blank: { client: "", what: "", type: "Film" },
          item: [
            { kind: "text", key: "client", label: "Client", required: true },
            { kind: "text", key: "what", label: "What we did", required: true },
            { kind: "select", key: "type", label: "Type", options: [
              { value: "Film", label: "Film" }, { value: "Event", label: "Event" }, { value: "Design", label: "Design" },
            ] },
          ],
        },
      ],
    },
  },
  {
    id: "stats",
    title: "Numbers",
    file: "src/content/data/stats.json",
    intro: "The figures under the homepage hero.",
    view: "/",
    root: {
      kind: "group",
      key: "",
      label: "Numbers",
      fields: [
        { kind: "group", key: "lead", label: "Big number", fields: statFields },
        { kind: "list", key: "cards", label: "Four cards", titleKey: "label", subtitleKey: "value", addLabel: "Add a card", blank: { value: "", label: "" }, item: statFields },
        { kind: "list", key: "row", label: "Row of small numbers", titleKey: "label", subtitleKey: "value", addLabel: "Add a number", blank: { value: "", label: "" }, item: statFields },
      ],
    },
  },
  {
    id: "media360",
    title: "Services",
    file: "src/content/data/media360.json",
    intro: "The seven Media 360 disciplines, the process steps and the sectors you work with.",
    view: "/#capabilities",
    root: {
      kind: "group",
      key: "",
      label: "Services",
      fields: [
        {
          kind: "list", key: "verticals", label: "Disciplines", titleKey: "name", subtitleKey: "line", thumbKey: "image",
          addLabel: "Add a discipline", blank: { key: "", slug: "", name: "", short: "", line: "", text: "", services: [] },
          item: [
            { kind: "text", key: "name", label: "Name", required: true },
            { kind: "text", key: "short", label: "Short name", required: true },
            { kind: "text", key: "line", label: "One-line promise", required: true },
            { kind: "textarea", key: "text", label: "Description", required: true },
            { kind: "lines", key: "services", label: "Services", help: "One per line." },
            { kind: "image", key: "image", label: "Image", folder: "services", optional: true },
            { kind: "text", key: "imageAlt", label: "Image description", optional: true },
            { kind: "text", key: "key", label: "Letter", required: true, help: "A–G. Projects link to disciplines by this letter." },
            { kind: "slug", key: "slug", from: "short", label: "Link name", required: true },
          ],
        },
        {
          kind: "list", key: "steps", label: "Process steps", titleKey: "name", subtitleKey: "text",
          addLabel: "Add a step", blank: { n: "", name: "", text: "", uses: [] },
          item: [
            { kind: "text", key: "n", label: "Number", required: true, placeholder: "08" },
            { kind: "text", key: "name", label: "Name", required: true },
            { kind: "textarea", key: "text", label: "Text", required: true },
            { kind: "multi", key: "uses", label: "Disciplines used", options: disciplineOptions },
          ],
        },
        { kind: "lines", key: "sectors", label: "Sectors", help: "One per line." },
      ],
    },
  },
  {
    id: "company",
    title: "Company details",
    file: "src/content/data/company.json",
    intro: "Contact details, tagline and social links used across the site.",
    view: "/contact",
    root: {
      kind: "group",
      key: "",
      label: "Company",
      fields: [
        { kind: "text", key: "name", label: "Company name", required: true },
        { kind: "text", key: "legalName", label: "Legal name", required: true },
        { kind: "text", key: "tagline", label: "Tagline", required: true },
        { kind: "text", key: "positioning", label: "Positioning line", required: true },
        { kind: "textarea", key: "description", label: "Description", required: true, help: "Also what Google and social previews show." },
        { kind: "email", key: "email", label: "Email", required: true },
        { kind: "text", key: "phone", label: "Phone", required: true },
        { kind: "url", key: "whatsapp", label: "WhatsApp link", required: true, placeholder: "https://wa.me/923332057534" },
        { kind: "textarea", key: "address", label: "Address", required: true },
        { kind: "url", key: "url", label: "Website address", required: true },
        {
          kind: "list", key: "socials", label: "Social links", titleKey: "name", subtitleKey: "href",
          addLabel: "Add a social link", blank: { name: "", href: "" },
          item: [
            { kind: "text", key: "name", label: "Network", required: true, help: "Instagram, LinkedIn, YouTube, Facebook or X get an icon." },
            { kind: "url", key: "href", label: "Link", required: true },
          ],
        },
      ],
    },
  },
];

export const sectionById = (id: string) => sections.find((s) => s.id === id);

export const UPLOAD_PREFIX = "/images/uploads/";

const isEmpty = (v: unknown) =>
  v === undefined || v === null || v === "" || v === false || (Array.isArray(v) && v.length === 0);

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

/** Collects problems with a value. Paths read like "Projects › APT Symposium › Main image". */
export function validate(field: Field, value: unknown, where: string, out: string[]): void {
  const at = where ? `${where} › ${field.label}` : field.label;
  if (isEmpty(value)) {
    if (field.required) out.push(`${at} is empty`);
    return;
  }
  switch (field.kind) {
    case "text": case "textarea": case "email": case "url": case "youtube": case "select": case "slug": case "image":
      if (typeof value !== "string") { out.push(`${at} should be text`); return; }
      if (value.length > 5000) out.push(`${at} is too long`);
      if (field.kind === "slug" && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) out.push(`${at} can only use lowercase letters, numbers and dashes`);
      if (field.kind === "url" && !/^https?:\/\/\S+$/.test(value)) out.push(`${at} should start with https://`);
      if (field.kind === "email" && !/^\S+@\S+\.\S+$/.test(value)) out.push(`${at} is not an email address`);
      if (field.kind === "youtube" && !/^[A-Za-z0-9_-]{11}$/.test(value)) out.push(`${at} is not a YouTube video`);
      if (field.kind === "select" && !field.options.some((o) => o.value === value)) out.push(`${at} has an unknown choice`);
      if (field.kind === "image" && !/^\/images\/[A-Za-z0-9/_.-]+$/.test(value)) out.push(`${at} has an invalid image path`);
      return;
    case "nullableText":
      if (value !== null && typeof value !== "string") out.push(`${at} should be text`);
      return;
    case "number":
      if (typeof value !== "number" || !Number.isFinite(value)) out.push(`${at} should be a number`);
      return;
    case "checkbox":
      if (typeof value !== "boolean") out.push(`${at} should be yes or no`);
      return;
    case "lines": case "multi":
      if (!Array.isArray(value) || value.some((x) => typeof x !== "string")) out.push(`${at} should be a list`);
      return;
    case "group": {
      if (!value || typeof value !== "object" || Array.isArray(value)) { out.push(`${at} is missing`); return; }
      const obj = value as Record<string, unknown>;
      for (const f of field.fields) validate(f, obj[f.key], field.key ? at : where, out);
      return;
    }
    case "list": {
      if (!Array.isArray(value)) { out.push(`${at} should be a list`); return; }
      if (value.length > 500) out.push(`${at} has too many items`);
      const seen = new Set<string>();
      value.forEach((item, i) => {
        if (!item || typeof item !== "object") { out.push(`${at} item ${i + 1} is invalid`); return; }
        const obj = item as Record<string, unknown>;
        const name = `${field.key ? at : field.label} › ${String(obj[field.titleKey] || `item ${i + 1}`)}`;
        for (const f of field.item) validate(f, obj[f.key], name, out);
        if (field.unique) {
          const u = String(obj[field.unique] ?? "");
          if (u && seen.has(u)) out.push(`${name}: link name "${u}" is used twice`);
          seen.add(u);
        }
      });
      return;
    }
  }
}

/** Drops empty optional keys so the saved file stays tidy. */
export function tidy(field: Field, value: unknown): unknown {
  if (field.kind === "group" && value && typeof value === "object") {
    const obj = { ...(value as Record<string, unknown>) };
    for (const f of field.fields) {
      if (f.optional && isEmpty(obj[f.key])) delete obj[f.key];
      else if (f.key in obj) obj[f.key] = tidy(f, obj[f.key]);
    }
    return obj;
  }
  if (field.kind === "list" && Array.isArray(value)) {
    return value.map((item) => tidy({ kind: "group", key: "", label: "", fields: field.item }, item));
  }
  if (field.kind === "lines" && Array.isArray(value)) return value.map((s) => String(s).trim()).filter(Boolean);
  if ((field.kind === "text" || field.kind === "textarea") && typeof value === "string") return value.trim();
  return value;
}

/** Every uploaded image path a value refers to. */
export function imagePaths(field: Field, value: unknown, out: Set<string>): void {
  if (field.kind === "image" && typeof value === "string") out.add(value);
  else if (field.kind === "group" && value && typeof value === "object")
    for (const f of field.fields) imagePaths(f, (value as Record<string, unknown>)[f.key], out);
  else if (field.kind === "list" && Array.isArray(value))
    for (const item of value) imagePaths({ kind: "group", key: "", label: "", fields: field.item }, item, out);
}
