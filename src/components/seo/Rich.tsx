import Link from "next/link";
import { Fragment } from "react";

// Plain text with links written as [words](/address/) or [words](https://…).
export default function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    return m[2].startsWith("/") ? <Link key={i} href={m[2]} className="se-a">{m[1]}</Link> : <a key={i} href={m[2]} className="se-a" target="_blank" rel="noopener">{m[1]}</a>;
  });
}
