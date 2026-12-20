"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The admin panel at /admin gets a plain screen: no intro, header, cursor or smooth scroll.
export default function SiteChrome({ top, bottom, children }: { top: ReactNode; bottom: ReactNode; children: ReactNode }) {
  const admin = usePathname()?.startsWith("/admin");
  if (admin) return <>{children}</>;
  return (
    <>
      {top}
      <main>{children}</main>
      {bottom}
    </>
  );
}
