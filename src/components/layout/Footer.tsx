import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { footerContent, getWhatsAppUrl, siteConfig } from "@/config/site";

/**
 * Site footer on the night band. One markup tree at every width: CSS grid
 * re-flows it, nothing is duplicated for phones. Contact values come from
 * siteConfig; empty ones are hidden.
 */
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

  const linkClass = "inline-flex min-h-11 items-center text-[0.9375rem] lg:min-h-0 lg:py-1.5 text-white/70 transition-colors hover:text-white";

  return (
    <footer className="border-t border-line-dark bg-void text-white/70">
      <Container className="py-7 lg:py-9">
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo tone="inverse" />
            <p className="mt-3 max-w-sm text-support text-white/70">{footerContent.statement}</p>
            {socials.length ? (
              <ul className="mt-4 flex gap-2">
                {socials.map(({ href, icon: Icon, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded border border-white/15 text-white/75 transition-colors duration-200 hover:border-white/50 hover:text-white"
                    >
                      <Icon size={17} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {footerContent.columns.map((col) => (
            <div key={col.heading} className="min-w-0 lg:col-span-2">
              <h2 className="label font-mono text-white/70">{col.heading}</h2>
              <ul className="mt-2 lg:mt-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-4">
            <h2 className="label font-mono text-white/70">Contact</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 lg:block">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-white/70">Serving businesses across India and internationally.</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line-dark pt-4 text-sm lg:pt-6 text-white/70 lg:mt-12">
          <p>
            © {year} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {footerContent.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center transition-colors lg:min-h-0 lg:py-1.5 hover:text-white">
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
