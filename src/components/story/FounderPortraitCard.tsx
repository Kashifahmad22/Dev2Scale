import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";
import { founder, founderMonogram } from "@/data/founder";
import { cn } from "@/lib/utils";

/**
 * Founder portrait with name, role and links, all from data/founder.ts.
 * Before a photo is set it draws a monogram inside a blueprint frame (corner
 * marks, 4:5 construction lines), so the slot reads as designed, not missing.
 */
export function FounderPortraitCard({ compact = false, className }: {
  /** Portrait beside the text instead of above it. */
  compact?: boolean;
  className?: string;
}) {
  const { name, role, portrait, statement, links } = founder;
  const socials = [
    { href: links.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: links.github, icon: Github, label: "GitHub" },
    { href: links.x, icon: Twitter, label: "X" },
  ].filter((s) => s.href);

  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-soft", compact && "flex", className)}>
      <div className={cn("relative overflow-hidden bg-night", compact ? "aspect-square w-[32%] flex-none lg:aspect-[4/5] lg:w-[42%]" : "aspect-[4/5] max-h-[26rem] w-full")}>
        {portrait ? (
          <Image
            src={portrait}
            alt={name ? `${name}, ${role}` : role}
            fill
            sizes="(min-width: 1024px) 26rem, 90vw"
            className="object-cover"
          />
        ) : (
          <Blueprint />
        )}
      </div>
      <figcaption className={cn("p-5 sm:p-6", compact && "self-center p-4")}>
        <p className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">{name || role}</p>
        {name ? <p className="mt-0.5 text-sm text-ink-muted">{role}</p> : null}
        <p className="mt-2 text-support text-ink-soft">{statement}</p>
        {socials.length ? (
          <ul className="mt-3 flex gap-4">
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
