import type { Metadata } from "next";
import ServiceOptions from "@/components/service-options/ServiceOptions";
import "@/components/service-options/service-options.css";

export const metadata: Metadata = { title: "Services section options", robots: { index: false, follow: false } };

export default function Page() {
  return <ServiceOptions />;
}
