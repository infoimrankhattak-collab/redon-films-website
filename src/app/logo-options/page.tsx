import type { Metadata } from "next";
import LogoOptions from "@/components/logo-options/LogoOptions";
import "@/components/logo-options/logo-options.css";

export const metadata: Metadata = { title: "Client logo options", robots: { index: false, follow: false } };

export default function Page() {
  return <LogoOptions />;
}
