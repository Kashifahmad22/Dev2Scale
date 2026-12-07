import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface MetaInput {
  /** Page title without the brand suffix (the root template adds it). */
  title: string;
  description: string;
  /** Route path beginning with "/", used for canonical + og:url. */
  path: string;
  /** Use the title verbatim (homepage). */
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

/**
 * Per-page metadata: unique title/description, canonical URL, Open Graph and
 * Twitter cards. The social image is the root app/opengraph-image.tsx; it is
 * referenced explicitly because a page-level `openGraph` object replaces the
 * inherited file-convention image on nested routes (only "/" kept it).
 */
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — Build. Automate. Grow.`,
};

export function buildMetadata({ title, description, path, absoluteTitle, noIndex }: MetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
