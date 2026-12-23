import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { business } from "@/data/business";
import { t } from "@/content";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const description =
  "ALI INTERIOR, Nagpur: POP false ceiling, gypsum ceiling, gypsum wall paneling, PVC panel, fluted wall panel, TV unit and POP jali work. Quality Work, Best Rate, On Time Work.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: `${business.name} | POP False Ceiling, PVC Panel & Fluted Wall in Nagpur`, template: `%s | ${business.name}` },
  description,
  applicationName: business.name,
  keywords: ["POP false ceiling Nagpur", "PVC panel Nagpur", "fluted wall panel Nagpur", "gypsum ceiling Nagpur", "POP design Nagpur", "Ahmed Ali Plaster of Paris Designs"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: business.name, locale: "en_IN", title: `${business.name} | ${business.tagline}`, description, url: "/" },
  twitter: { card: "summary_large_image", title: `${business.name} | POP & PVC Specialist, Nagpur`, description },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#141210", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">{t.nav.skip}</a>
        <JsonLd data={localBusinessJsonLd()} />
        <SmoothScroll />
        <CursorGlow />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
