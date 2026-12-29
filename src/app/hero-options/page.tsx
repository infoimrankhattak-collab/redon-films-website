import type { Metadata } from "next";
import HeroOptions from "@/components/hero-options/HeroOptions";
import "@/components/hero-options/hero-options.css";

export const metadata: Metadata = { title: "Hero options", robots: { index: false, follow: false } };

export default function Page() {
  return <HeroOptions />;
}
