import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "@/components/a11y/a11y.css";
import { site } from "@/content/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import TvIntro from "@/components/TvIntro";
import PageTransition from "@/components/PageTransition";
import A11yBoot from "@/components/a11y/A11yBoot";
import AccessibilityPanel from "@/components/a11y/AccessibilityPanel";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-barlow" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-dm" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Redon Films · Media 360. Ideas to Impact.", template: "%s · Redon Films" },
  description: site.description,
  openGraph: {
    title: "Redon Films · Media 360. Ideas to Impact.",
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: "/images/work/apt-2026.jpg", width: 1352, height: 739 }],
    locale: "en_PK",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@redonfilms" },
};

export const viewport: Viewport = { themeColor: "#141414" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${barlow.variable} ${dm.variable} ${instrument.variable}`}>
      <body>
        <A11yBoot />
        <TvIntro />
        <SmoothScroll />
        <PageTransition />
        <Cursor />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <AccessibilityPanel />
      </body>
    </html>
  );
}
