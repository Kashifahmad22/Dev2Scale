import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";
import { founder, founderMonogram } from "@/data/founder";
import { siteConfig } from "@/config/site";
import { TextLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Founder portrait with name, role and links, all from data/founder.ts.
 * Before a photo is set it draws a monogram inside a blueprint frame (corner
 * marks, construction lines), so the slot reads as designed, not missing.
 */
export function FounderPortraitCard({ className }: { className?: string }) {
  const { name, role, portrait, statement, links } = founder;
  const socials = [
    { href: links.linkedin, icon: Linkedin, label: `${name.split(" ")[0] || "Founder"} on LinkedIn` },
    { href: siteConfig.social.linkedin, icon: Linkedin, label: "Dev2Scale on LinkedIn" },
    { href: links.github, icon: Github, label: "GitHub" },
    { href: links.x, icon: Twitter, label: "X" },
  ].filter((s) => s.href);

  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-soft", className)}>
      <div className="relative aspect-square w-full overflow-hidden bg-night">
        {portrait ? (
          <Image
            src={portrait}
            alt={name ? `${name}, ${role}` : role}
            fill
            sizes="(min-width: 1024px) 26rem, 90vw"
            className="object-cover object-top"
          />
        ) : (
          <Blueprint />
        )}
      </div>
      <figcaption className="p-5 sm:p-6">
        <p className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">{name || role}</p>
        {name ? <p className="mt-0.5 text-sm text-ink-muted">{role}</p> : null}
        <p className="mt-2 text-support text-ink-soft">{statement}</p>
        {socials.length ? (
          <ul className="mt-3 flex flex-wrap gap-x-5">
            {socials.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline-offset-2 hover:underline"
                >
                  <Icon size={15} aria-hidden /> {label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** One line on the homepage: portrait (or monogram), role, promise, and where to read more. */
export function FounderSnapshot() {
  const { name, role, avatar, statement } = founder;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <div className="relative grid h-16 w-16 flex-none place-items-center overflow-hidden rounded-full border border-strong bg-card">
        {avatar ? (
          <Image src={avatar} alt={name ? `${name}, ${role}` : role} fill sizes="64px" className="object-cover" />
        ) : (
          <span aria-hidden className="font-display font-semibold tracking-[-0.03em] text-ink">
            {founderMonogram}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1 basis-60">
        <p className="font-semibold text-ink">{name ? `${name} · ${role}` : role}</p>
        <p className="text-support text-ink-soft">{statement}</p>
      </div>
      <p className="flex flex-wrap items-center gap-x-6 text-support">
        <TextLink href="/process#engagement" className="min-h-11">
          Three ways to work with us
        </TextLink>
        <TextLink href="/about" className="min-h-11">
          About us
        </TextLink>
      </p>
    </div>
  );
}

function Blueprint() {
  const corner = "absolute h-5 w-5 border-white/45";
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="grid-paper-dark absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(28,147,255,0.22),transparent_75%)]" />
      <svg className="absolute inset-0 h-full w-full text-white/15" preserveAspectRatio="none" viewBox="0 0 100 125">
        <path d="M0 0 100 125M100 0 0 125M50 0V125M0 62.5H100" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" />
      </svg>
      <span className={cn(corner, "left-5 top-5 border-l border-t")} />
      <span className={cn(corner, "right-5 top-5 border-r border-t")} />
      <span className={cn(corner, "bottom-5 left-5 border-b border-l")} />
      <span className={cn(corner, "bottom-5 right-5 border-b border-r")} />
      <span className="absolute left-1/2 top-1/2 grid aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-night font-display text-[1.75rem] sm:text-[2.25rem] font-semibold tracking-[-0.04em] text-white">
        {founderMonogram}
      </span>
    </div>
  );
}
