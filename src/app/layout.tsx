import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollDriver } from "@/components/motion/ScrollDriver";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteConfig } from "@/config/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

// Fonts are self-hosted (latin subset, SIL Open Font License) so builds never
// depend on fetching from Google Fonts, which intermittently failed on deploy.

// Everything you read: Inter Tight, one variable file for headings and body.
const sans = localFont({
  src: "./fonts/inter-tight-latin-var.woff2",
  weight: "400 800",
  variable: "--font-sans",
  display: "swap",
});

// One outlined display word. A static cut (letters merged with
// fontTools removeOverlaps), because the stock files' outlines
// show the overlaps between strokes.
const outline = localFont({
  src: "./fonts/inter-tight-latin-700-outline.woff2",
  weight: "700",
  variable: "--font-outline",
  display: "swap",
  preload: false,
});

// Brand: the logo wordmark's geometric sans. Wordmark only (Logo component).
const brand = localFont({
  src: "./fonts/montserrat-latin-700.woff2",
  weight: "700",
  variable: "--font-brand",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin-var.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
  preload: false, // Small labels only.
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Websites, Automation & Performance Marketing`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#03050C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${sans.variable} ${outline.variable} ${mono.variable} ${brand.variable}`}
    >
      <body className="bg-canvas font-sans text-ink antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <ScrollProgress />
        <ScrollDriver />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
