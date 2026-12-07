/**
 * Site identity, contact channels, navigation and footer.
 *
 * Marketing copy and business data live in src/content/*. This file holds only
 * values that identify the business and how to reach it. Empty strings mean
 * "not available" — the UI hides anything that is empty. Never fill a field
 * with a plausible-looking placeholder (see CLAUDE.md → no fabricated claims).
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://dev2scale.com").replace(/\/$/, "");

export const siteConfig = {
  name: "Dev2Scale",
  tagline: "Build. Automate. Grow.",
  description:
    "Dev2Scale builds high-performing websites, automates business operations with AI and workflows, and runs performance marketing that turns attention into enquiries.",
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

  /**
   * Founder details render on the homepage and About page only when filled.
   * Leave empty until the founder supplies them — do not invent a biography.
   */
  founder: {
    name: "",
    role: "Founder, Dev2Scale",
    /** Optional path under /public, e.g. "/founder.jpg". */
    photo: "",
    /** First-person paragraphs written or approved by the founder. */
    bio: [] as string[],
    linkedin: "",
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
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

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
        { label: "Pricing", href: "/pricing" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};
