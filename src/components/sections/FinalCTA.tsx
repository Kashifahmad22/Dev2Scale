import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { GapPicker } from "@/components/sections/home/GapPicker";
import { finalCtaContent } from "@/content/home";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { isContactConfigured } from "@/lib/contact-delivery";

const NEXT_STEPS = [
  "Tell us about the business and what isn’t working.",
  "We reply with questions or a time for a short call.",
  "You get a recommendation and a price before anything starts.",
];

export function directChannels() {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  return [
    whatsapp && { label: "WhatsApp us", href: whatsapp },
    siteConfig.contact.email && { label: `Email ${siteConfig.contact.email}`, href: `mailto:${siteConfig.contact.email}` },
    siteConfig.contact.calendly && { label: "Book a call", href: siteConfig.contact.calendly },
  ].filter(Boolean) as { label: string; href: string }[];
}

/**
 * Closing CTA band. `withForm` embeds the enquiry form (homepage); otherwise
 * it links to /contact and direct channels.
 */
export function FinalCTA({
  title = finalCtaContent.title,
  accent = finalCtaContent.accent,
  body = finalCtaContent.body,
  ctaLabel = "Let’s talk about your project",
  ctaHref = "/contact",
  withForm = false,
  withGaps = false,
}: {
  title?: string;
  accent?: string;
  body?: string;
  ctaLabel?: string;
  /** Contextual destination, e.g. /contact?need=websites. */
  ctaHref?: string;
  withForm?: boolean;
  /** Homepage: the journey gaps as chips that pre-fill the form. */
  withGaps?: boolean;
}) {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  return (
    <section className="relative overflow-hidden bg-night py-section text-white" aria-labelledby="final-cta-title">
      {/* Brand light, from the logo: ember rising bottom-left, electric blue top-right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_55%_at_0%_100%,rgba(250,90,30,0.20),transparent_70%),radial-gradient(40%_45%_at_100%_0%,rgba(28,147,255,0.14),transparent_70%)]"
      />
      <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_80%_at_20%_20%,black,transparent_80%)]" />
      <Container className="relative">
        <Eyebrow tone="dark">{finalCtaContent.eyebrow}</Eyebrow>
        <h2 id="final-cta-title" className="mt-8 max-w-[18ch] font-display text-display-xl font-semibold text-white lg:max-w-[20ch]">
          {title} {accent ? <span className="accent-serif font-normal text-accent-bright">{accent}</span> : null}
        </h2>

        <div className={withForm ? "mt-14 grid gap-12 border-t border-white/15 pt-12 lg:grid-cols-12 lg:gap-16" : "mt-10"}>
          <div className={withForm ? "lg:col-span-5" : "max-w-2xl"}>
            <p className="text-lead text-white/75">{body}</p>
            {withForm && withGaps ? (
              <div className="mt-10">
                <GapPicker />
              </div>
            ) : null}
            {withForm ? (
              <ol className="mt-10 space-y-5">
                {NEXT_STEPS.map((step, i) => (
                  <li key={step} className="flex gap-4 text-support text-white/80">
                    <span className="font-mono text-[0.75rem] text-signal-bright">{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </li>
                ))}
              </ol>
            ) : null}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {!withForm ? (
                <Button href={ctaHref} size="lg" variant="inverse">
                  {ctaLabel}
                </Button>
              ) : null}
              {whatsapp ? (
                <Button href={whatsapp} size="lg" variant="outline-inverse" arrow="external">
                  WhatsApp us
                </Button>
              ) : null}
              {siteConfig.contact.calendly ? (
                <Button href={siteConfig.contact.calendly} size="lg" variant="outline-inverse" arrow="external">
                  Book a 30-min call
                </Button>
              ) : null}
            </div>
            {withForm && siteConfig.contact.email ? (
              <p className="mt-8 text-sm text-white/50">
                Prefer email?{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-white/80 underline underline-offset-2 hover:text-white">
                  {siteConfig.contact.email}
                </a>
              </p>
            ) : null}
          </div>
          {withForm ? (
            <div className="lg:col-span-7">
              <ContactForm configured={isContactConfigured()} channels={directChannels()} tone="dark" />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
