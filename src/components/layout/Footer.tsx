import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { footerContent, getWhatsAppUrl, siteConfig } from "@/config/site";

/** Site footer on the night band. Contact values come from siteConfig; empty ones are hidden. */
export function Footer() {
  const year = new Date().getFullYear();
  const { contact, social } = siteConfig;
  const whatsapp = getWhatsAppUrl();

  const socials = [
    { href: social.linkedin, icon: Linkedin, label: "Dev2Scale on LinkedIn (opens in a new tab)" },
    { href: social.instagram, icon: Instagram, label: "Dev2Scale on Instagram (opens in a new tab)" },
    { href: social.facebook, icon: Facebook, label: "Dev2Scale on Facebook (opens in a new tab)" },
    { href: social.twitter, icon: Twitter, label: "Dev2Scale on X (opens in a new tab)" },
  ].filter((s) => s.href);

  const contactLinks = [
    contact.email && { label: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { label: contact.phone, href: `tel:${contact.phoneE164}` },
    whatsapp && { label: "WhatsApp", href: whatsapp },
    contact.calendly && { label: "Book a call", href: contact.calendly },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="border-t border-line-dark bg-night text-white/70">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="inverse" />
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-white/60">{footerContent.statement}</p>
            {socials.length ? (
              <ul className="mt-6 flex gap-2">
                {socials.map(({ href, icon: Icon, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/15 text-white/70 transition-[color,border-color,transform] duration-200 ease-clean hover:-translate-y-0.5 hover:border-transparent hover:text-white focus-visible:border-transparent focus-visible:text-white"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-br from-brand-orange to-brand-blue opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                      <Icon size={17} aria-hidden className="relative" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footerContent.columns.map((col) => (
              <div key={col.heading}>
                <h2 className="label font-mono text-white/45">{col.heading}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-[0.9375rem] text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="label font-mono text-white/45">Contact</h2>
              <ul className="mt-4 space-y-1">
                {contactLinks.map((link) => {
                  const web = link.href.startsWith("http");
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-block break-all py-1.5 text-[0.9375rem] text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-white/45">Serving businesses across India and internationally.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {footerContent.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
