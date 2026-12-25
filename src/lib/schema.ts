import { founder } from "@/data/founder";
import { siteConfig } from "@/config/site";
import type { FaqItem } from "@/data/home";
import { VOICE_DEMO_DATE, type Film } from "@/data/voice-demo";
import { absoluteUrl } from "@/lib/seo";

/**
 * JSON-LD builders. Only facts that exist in config are emitted — no address,
 * rating, review or price data is invented.
 */

const orgId = `${siteConfig.url}/#organization`;

export function organizationSchema() {
  const { contact, social, company } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: contact.email || undefined,
    telephone: contact.phoneE164 || undefined,
    foundingDate: company.foundedYear,
    founder: founder.name ? { "@type": "Person", name: founder.name, jobTitle: "Founder", url: absoluteUrl("/about"), sameAs: Object.values(founder.links).filter(Boolean) } : undefined,
    areaServed: company.areaServed.map((name) =>
      name === "Worldwide" ? { "@type": "Place", name } : { "@type": "Country", name },
    ),
    sameAs: [social.linkedin, social.instagram, social.facebook, social.twitter].filter(Boolean),
    knowsAbout: [
      "Website development",
      "eCommerce development",
      "Business process automation",
      "WhatsApp automation",
      "AI voice agents",
      "AI receptionists",
      "Performance marketing",
      "Meta Ads",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": orgId },
    inLanguage: "en-IN",
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { "@id": orgId, "@type": "ProfessionalService", name: siteConfig.name },
    areaServed: siteConfig.company.areaServed.map((name) => ({ "@type": "Place", name })),
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

/** Only for a film that plays on the same page. */
export function videoSchema(film: Film) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `AI voice agent for real estate, Hindi demo call: ${film.tab.toLowerCase()}`,
    description: `${film.title} ${film.note}`,
    thumbnailUrl: absoluteUrl(film.poster),
    contentUrl: absoluteUrl(film.src),
    uploadDate: `${VOICE_DEMO_DATE}T00:00:00+05:30`,
    duration: `PT${film.seconds}S`,
    inLanguage: "hi",
    publisher: { "@id": orgId },
  };
}

/** Only use on pages that visibly render the same questions and answers. */
export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}
