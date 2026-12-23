import { FAQSection } from "@/components/sections/FAQSection";
import { Button } from "@/components/ui/Button";
import { contactFaqs } from "@/data/home";
import { Facebook, Instagram, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { directChannels } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact — Book a Free Consultation",
  description:
    "Book a free 30-minute call, message us on WhatsApp or send a short enquiry about a website, online store, automation, AI system or ad campaign.",
  path: "/contact",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
];

const nextSteps = [
  "We read your message and reply by email or WhatsApp.",
  "If it’s a fit, we book a free consultation to understand the business.",
  "You receive a written proposal with scope, investment and milestones.",
];

export default function ContactPage() {
  const { contact, social } = siteConfig;
  const socials = [
    { href: social.instagram, icon: Instagram, label: "Instagram" },
    { href: social.facebook, icon: Facebook, label: "Facebook" },
    { href: social.linkedin, icon: Linkedin, label: "LinkedIn" },
  ].filter((s) => s.href);
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  const channels = [
    whatsapp && { icon: MessageCircle, label: "WhatsApp", detail: contact.phone, href: whatsapp },
    contact.email && { icon: Mail, label: "Email", detail: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, label: "Call", detail: contact.phone, href: `tel:${contact.phoneE164}` },
  ].filter(Boolean) as { icon: typeof Mail; label: string; detail: string; href: string }[];

  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        compact
        eyebrow="Contact"
        title="Let’s talk about"
        accent="your project."
        intro="Pick a time for a free 30-minute call, or send a short message below and we’ll reply. No obligation either way."
        actions={
          contact.calendly ? (
            <>
              <Button href={contact.calendly} size="lg" variant="ember">
                Book a free 30-minute call
              </Button>
              {whatsapp ? (
                <Button href={whatsapp} size="lg" variant="outline-inverse" arrow="external">
                  WhatsApp us
                </Button>
              ) : null}
            </>
          ) : null
        }
      />
      <Section spacing="compact">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:order-2">
            <ContactForm channels={directChannels()} />
          </div>
          <aside className="lg:col-span-5 lg:order-1" aria-label="Other ways to reach us">
            <h2 className="label font-mono text-ink-muted">Prefer another way?</h2>
            <ul className="mt-5 divide-y border-y border-ink/15">
              {channels.map(({ icon: Icon, label, detail, href }) => {
                const web = href.startsWith("http");
                return (
                  <li key={href}>
                    <a
                      href={href}
                      {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 py-5"
                    >
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded border border-strong text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                        <Icon size={18} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium text-ink group-hover:text-accent">{label}</span>
                        <span className="block truncate text-sm text-ink-muted">{detail}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {socials.length ? (
              <>
                <h2 className="label mt-8 font-mono text-ink-muted">Follow our work</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {socials.map(({ href, icon: Icon, label }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex h-11 items-center gap-2 rounded border border-strong px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                      >
                        <Icon size={16} aria-hidden className="transition-transform duration-200 ease-clean group-hover:-translate-y-px" />
                        {label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <h2 className="label mt-8 font-mono text-ink-muted">What happens next</h2>
            <ol className="mt-5 space-y-4">
              {nextSteps.map((s, i) => (
                <li key={s} className="flex gap-4 text-support text-ink-soft">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>
      <FAQSection items={contactFaqs} title="Before you write to us." withSchema={false} />
    </main>
  );
}
