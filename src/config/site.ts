/**
 * Site identity, contact channels, navigation and footer.
 *
 * Marketing copy and business data live in src/data/*. This file holds only
 * values that identify the business and how to reach it. Empty strings mean
 * "not available" — the UI hides anything that is empty. Never fill a field
 * with a plausible-looking placeholder (see CLAUDE.md → no fabricated claims).
 */

/** The host redirects dev2scale.com to www, so canonical links always name the www address. */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.dev2scale.com")
  .replace(/\/$/, "")
  .replace(/^https?:\/\/dev2scale\.com$/, "https://www.dev2scale.com");

export const siteConfig = {
  name: "Dev2Scale",
  tagline: "Build. Automate. Grow.",
  description:
    "Dev2Scale builds connected growth, web and automation systems for D2C brands, growing SMEs and scaling businesses.",
  url: siteUrl,
  locale: "en_IN",

  contact: {
    email: "hello@dev2scale.com",
    /** Display format. */
    phone: "+91 78580 57383",
    /** E.164 digits for tel: links. */
    phoneE164: "+917858057383",
    calendly: "https://calendly.com/mkkashif2002/30min",
    /** wa.me link (digits only). Hidden everywhere if empty or malformed. */
    whatsapp: "https://wa.me/917858057383",
  },

  social: {
    linkedin: "https://linkedin.com/company/dev2scale",
    instagram: "https://www.instagram.com/dev2.scale",
    facebook: "https://www.facebook.com/profile.php?id=61596971145994",
    twitter: "",
  },

  company: {
    legalName: "Dev2Scale",
    areaServed: ["India", "Worldwide"],
    foundedYear: "2025",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Returns a valid wa.me URL (optionally with a prefilled message) or null. */
export function getWhatsAppUrl(message?: string): string | null {
  const raw = siteConfig.contact.whatsapp;
  const match = raw.match(/^https:\/\/wa\.me\/\+?(\d{8,15})$/);
  if (!match) return null;
  const base = `https://wa.me/${match[1]}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** The one primary call to action. Reuse it; don't write new CTA wording. */
export const primaryCta = {
  label: "Book a free consultation",
  href: "/contact",
} as const;

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export const footerContent = {
  statement:
    "We build digital experiences, automate business operations, and help businesses grow — as one connected system.",
  columns: [
    {
      heading: "Services",
      links: [
        { label: "Websites", href: "/services/websites" },
        { label: "eCommerce", href: "/services/ecommerce" },
        { label: "Automation", href: "/services/automation" },
        { label: "AI Systems", href: "/services/ai-systems" },
        { label: "AI Voice Agent Demo", href: "/work/real-estate-voice-agent" },
        { label: "Performance Marketing", href: "/services/performance-marketing" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Solutions", href: "/solutions" },
        { label: "Work", href: "/work" },
        { label: "About", href: "/about" },
        { label: "Process", href: "/process" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};
