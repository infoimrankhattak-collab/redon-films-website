import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./seo.css";
import { site } from "@/content/site";
import JsonLd from "@/components/seo/JsonLd";
import { HOME_TITLE, SITE_DESCRIPTION, ogImage, siteGraph } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import TvIntro from "@/components/TvIntro";
import PageTransition from "@/components/PageTransition";
import ChatBot from "@/components/chat/ChatBot";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-barlow" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-dm" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: HOME_TITLE, template: "%s | Redon Films" },
  description: SITE_DESCRIPTION,
  applicationName: site.name,
  // Canonical addresses are set page by page, with pageMeta() from @/lib/seo.
  openGraph: { title: HOME_TITLE, description: SITE_DESCRIPTION, siteName: site.name, images: [ogImage()], locale: "en_PK", type: "website" },
  twitter: { card: "summary_large_image", site: "@redonfilms" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport: Viewport = { themeColor: "#141414" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${dm.variable} ${instrument.variable}`}>
      <body>
        <JsonLd data={siteGraph()} />
        <TvIntro />
        <SmoothScroll />
        <PageTransition />
        <Cursor />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
