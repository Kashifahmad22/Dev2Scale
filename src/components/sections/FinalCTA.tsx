import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { WorldSlot } from "@/components/world/WorldSlot";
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

/** Closing CTA band for inner pages. The homepage ends in home/ContactFinale. */
export function FinalCTA({
  title = finalCtaContent.title,
  accent = finalCtaContent.accent,
  body = finalCtaContent.body,
  ctaHref = primaryCta.href,
}: {
  title?: string;
  accent?: string;
  body?: string;
  /** Contextual destination, e.g. /contact?need=websites. */
  ctaHref?: string;
}) {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  return (
    <section className="relative overflow-hidden bg-void py-section-tight text-white" aria-labelledby="final-cta-title">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_70%_at_0%_100%,rgba(250,90,30,0.28),transparent_70%),radial-gradient(42%_70%_at_100%_0%,rgba(7,87,242,0.34),transparent_70%)]"
      />
      <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_80%_at_20%_20%,black,transparent_80%)]" />
      <Container className="relative lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
        <Eyebrow tone="dark">{finalCtaContent.eyebrow}</Eyebrow>
        <h2 id="final-cta-title" className="mt-6 max-w-[22ch] text-display-lg font-bold text-white">
          {title} <span className="text-white/65">{accent}</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lead text-white/75">{body}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href={ctaHref} size="lg" variant="ember">
            {primaryCta.label}
          </Button>
          {whatsapp ? (
            <Button href={whatsapp} size="lg" variant="outline-inverse" arrow="external">
              WhatsApp us
            </Button>
          ) : null}
        </div>
        </div>
        <WorldSlot scene="mark" className="mt-10 h-48 sm:h-64 lg:col-span-5 lg:mt-0 lg:h-80" />
      </Container>
    </section>
  );
}
