import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteConfig } from "@/config/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

// Fonts are self-hosted (latin subset, SIL Open Font License) so builds never
// depend on fetching from Google Fonts, which intermittently failed on deploy.

// Display: a characterful grotesque for headings.
const display = localFont({
  src: "./fonts/bricolage-grotesque-latin-var.woff2",
  weight: "200 800",
  variable: "--font-display",
  display: "swap",
});

// Editorial accent: serif italic for one phrase per heading.
const serif = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
  preload: false, // Only used in closing moments, far below the first screen.
});

const sans = localFont({
  src: "./fonts/inter-latin-var.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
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
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} ${brand.variable}`}
    >
      <body className="bg-canvas font-sans text-ink antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
