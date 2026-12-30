import ContactBrief from "@/components/ContactBrief";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, pageMeta, webPage } from "@/lib/seo";

const seo = {
  path: "/contact/",
  title: "Contact Our Studio in F-11 Markaz, Islamabad",
  description: "Start a project with Redon Films in Islamabad. Call or WhatsApp +92 333 2057534, email info@redonfilms.com, or build a short brief to send to our team.",
};
export const metadata = pageMeta(seo);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[webPage({ ...seo, type: "ContactPage" }), breadcrumbs([{ name: "Contact", path: seo.path }])]} />
      <ContactBrief />
    </>
  );
}
