import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { GapPicker } from "@/components/sections/home/GapPicker";
import { cn } from "@/lib/utils";
import { finalCtaContent } from "@/data/home";
import { getWhatsAppUrl, primaryCta, siteConfig } from "@/config/site";

export function directChannels() {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  return [
    whatsapp && { label: "WhatsApp us", href: whatsapp },
    siteConfig.contact.email && { label: `Email ${siteConfig.contact.email}`, href: `mailto:${siteConfig.contact.email}` },
    siteConfig.contact.calendly && { label: "Book a call", href: siteConfig.contact.calendly },
  ].filter(Boolean) as { label: string; href: string }[];
}

/**
 * Closing CTA band. Links to /contact and the direct channels; `quickForm`
 * (homepage) adds the gap chips and the compact enquiry form, which posts to
 * the same /api/contact endpoint as the full form.
 */
export function FinalCTA({
  title = finalCtaContent.title,
  accent = finalCtaContent.accent,
  body = finalCtaContent.body,
  ctaHref = primaryCta.href,
  quickForm = false,
}: {
  title?: string;
  accent?: string;
  body?: string;
  /** Contextual destination, e.g. /contact?need=websites. */
  ctaHref?: string;
  quickForm?: boolean;
}) {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  return (
    <section className={cn("relative overflow-hidden bg-night text-white", quickForm ? "py-7 lg:py-[3.25rem]" : "py-section-tight")} aria-labelledby="final-cta-title">
      {/* Brand light, from the logo: ember rising bottom-left, electric blue top-right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_55%_at_0%_100%,rgba(250,90,30,0.20),transparent_70%),radial-gradient(40%_45%_at_100%_0%,rgba(28,147,255,0.14),transparent_70%)]"
      />
      <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_80%_at_20%_20%,black,transparent_80%)]" />
      <Container className="relative">
        <div className={quickForm ? "grid gap-6 lg:grid-cols-12 lg:gap-14" : undefined}>
          <div className={quickForm ? "min-w-0 lg:col-span-6" : undefined}>
            <Eyebrow tone="dark">{finalCtaContent.eyebrow}</Eyebrow>
            <h2
              id="final-cta-title"
              className={
                quickForm
                  ? "mt-3 font-display text-display-md font-semibold text-white"
                  : "mt-6 max-w-[22ch] font-display text-display-lg font-semibold text-white"
              }
            >
              {title} <span className="accent-serif font-normal text-accent-bright">{accent}</span>
            </h2>
            <p className={cn("max-w-2xl text-white/75", quickForm ? "mt-3 text-body" : "mt-5 text-lead")}>{body}</p>
            {quickForm ? (
              <div className="mt-5">
                <GapPicker />
              </div>
            ) : null}
            <div className={cn("flex gap-3", quickForm ? "mt-4" : "mt-6", quickForm ? "flex-wrap" : "flex-col sm:flex-row sm:flex-wrap")}>
              {!quickForm ? (
                <Button href={ctaHref} size="lg" variant="inverse">
                  {primaryCta.label}
                </Button>
              ) : null}
              {whatsapp ? (
                <Button href={whatsapp} size={quickForm ? "md" : "lg"} variant="outline-inverse" arrow="external">
                  WhatsApp us
                </Button>
              ) : null}
              {quickForm && siteConfig.contact.calendly ? (
                <Button href={siteConfig.contact.calendly} variant="outline-inverse" arrow="external">
                  Book a call
                </Button>
              ) : null}
            </div>
          </div>
          {quickForm ? (
            <div className="lg:col-span-6">
              <ContactForm channels={directChannels()} tone="dark" compact />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
