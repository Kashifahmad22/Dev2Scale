"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { navLinks, primaryCta, getWhatsAppUrl, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sticky site header. Desktop: links with a Services menu + primary CTA.
 * Mobile: full-height sheet with scroll lock, Escape to close, focus handling.
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  /** Phones: the booking button joins the header once the page's own hero button has scrolled away. */
  const [showBooking, setShowBooking] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const servicesPanel = useRef<HTMLDivElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setShowBooking(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Mobile sheet: lock scroll, focus first link, Escape closes.
  useEffect(() => {
    if (!mobileOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    mobilePanel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        mobileToggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Services menu: Escape and outside click close it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesButton.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!servicesPanel.current?.contains(t) && !servicesButton.current?.contains(t)) setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [servicesOpen]);

  const openOnHover = useCallback(() => {
    clearTimeout(hoverTimer.current);
    setServicesOpen(true);
  }, []);
  const closeOnLeave = useCallback(() => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setServicesOpen(false), 160);
  }, []);

  const whatsapp = getWhatsAppUrl();
  const solid = scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-clean",
        solid ? "border-b border-line-dark bg-void" : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-[var(--header-height)] max-w-container items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Logo tone="inverse" />

        {/* Desktop */}
        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) =>
            link.href === "/services" ? (
              <li key={link.href} className="relative" onMouseEnter={openOnHover} onMouseLeave={closeOnLeave}>
                <button
                  ref={servicesButton}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-1 py-2 text-sm transition-colors",
                    "hover:text-white", isActive(pathname, link.href) ? "text-white" : "text-white/75",
                  )}
                >
                  {link.label}
                  <ChevronDown
                    size={15}
                    aria-hidden
                    className={cn("transition-transform duration-200", servicesOpen && "rotate-180")}
                  />
                </button>
                <div
                  ref={servicesPanel}
                  id="services-menu"
                  hidden={!servicesOpen}
                  className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-xl border bg-card shadow-soft">
                    <ul className="grid grid-cols-2 gap-1 p-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="group block rounded-lg p-3 transition-colors hover:bg-paper focus-visible:bg-paper"
                          >
                            <span className="flex items-center gap-2 text-sm font-medium text-ink">
                              <span className={cn("h-2 w-2 rounded-[2px]", pillarStyles[s.pillar].dot)} aria-hidden />
                              {s.name}
                            </span>
                            <span className="mt-1 block text-sm leading-snug text-ink-muted">{s.tagline}</span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href="/services"
                          className="flex h-full items-center justify-between rounded-lg bg-paper p-3 text-sm font-medium text-ink transition-colors hover:text-accent"
                        >
                          All services <ArrowRight size={15} aria-hidden />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={cn(
                    "py-2 text-sm transition-colors",
                    "hover:text-white", isActive(pathname, link.href) ? "text-white" : "text-white/75",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="hidden lg:block">
          <Button href={primaryCta.href} size="sm" variant="ember">
            {primaryCta.label}
          </Button>
        </div>

        {/* Mobile booking + toggle */}
        <div className="flex flex-none items-center gap-1.5 max-[359px]:gap-0 lg:hidden">
          <Button
            href={siteConfig.contact.calendly || primaryCta.href}
            size="sm"
            variant="ember"
            arrow={false}
            className={cn("h-11 transition-opacity max-[359px]:px-2.5", showBooking && !mobileOpen ? "opacity-100" : "invisible opacity-0")}
          >
            Book a call
          </Button>
          <button
            ref={mobileToggle}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        ref={mobilePanel}
        id="mobile-menu"
        hidden={!mobileOpen}
        className="h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t bg-void lg:hidden"
      >
        <div className="flex min-h-full flex-col px-5 pb-8 pt-4 sm:px-8">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-b">
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-display text-2xl font-medium tracking-tight text-ink"
                >
                  {link.label}
                  <ArrowRight size={18} aria-hidden className="text-ink-muted" />
                </Link>
                {link.href === "/services" ? (
                  <ul className="-mt-1 grid grid-cols-2 gap-x-4 gap-y-1 pb-4">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="flex min-h-11 items-center gap-2 text-[0.9375rem] text-ink-soft"
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-[2px]", pillarStyles[s.pillar].dot)} aria-hidden />
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-8">
            <Button variant="ember" href={primaryCta.href} size="lg" className="w-full">
              {primaryCta.label}
            </Button>
            {whatsapp ? (
              <Button href={whatsapp} variant="secondary" size="lg" className="w-full">
                WhatsApp us
              </Button>
            ) : null}
            <p className="pt-2 text-center text-sm text-ink-muted">
              <a href={`mailto:${siteConfig.contact.email}`} className="tap hover:text-accent">
                {siteConfig.contact.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
