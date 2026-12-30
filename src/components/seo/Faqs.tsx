import type { Faq } from "@/content/seo";
import { faqPage } from "@/lib/seo";
import JsonLd from "./JsonLd";
import Rich from "./Rich";

// Questions and answers. The answers are always in the page, open or closed, so search engines can read them.
export default function Faqs({ faqs, title, em, label = "Questions" }: { faqs: Faq[]; title: string; em: string; label?: string }) {
  return (
    <section className="se-faq section" aria-labelledby="faq-h">
      <JsonLd data={[faqPage(faqs)]} />
      <div className="se-faq-head">
        <span className="label se-kick">{label}</span>
        <h2 id="faq-h" className="h2">{title} <em>{em}</em></h2>
      </div>
      <div className="se-faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0}>
            <summary><h3>{f.q}</h3><i aria-hidden="true" /></summary>
            <p><Rich text={f.a} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}
