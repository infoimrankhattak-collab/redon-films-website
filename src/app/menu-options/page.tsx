import type { Metadata } from "next";
import MenuOptions from "@/components/menus/MenuOptions";
import "@/components/menus/menus.css";

export const metadata: Metadata = { title: "Menu options", robots: { index: false, follow: false } };

export default function Page() {
  return <MenuOptions />;
}
