import { useId } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Dev2Scale mark, vectorised from the brand logo: a code chevron pair
 * (< >) holding rising growth bars — ember orange (build, grow) flowing into
 * electric blue (scale). Gradient stops match the `brand` tokens in
 * tailwind.config.ts. Gradient ids come from useId so the navbar and footer
 * instances never share an id.
 */
export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const ember = `d2s-ember-${uid}`;
  const blue = `d2s-blue-${uid}`;
  return (
    <svg viewBox="8 12 316 168" aria-hidden className={cn("h-7 w-auto", className)}>
      <defs>
        <linearGradient id={ember} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFA81F" />
          <stop offset="1" stopColor="#FA5A1E" />
        </linearGradient>
        <linearGradient id={blue} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C93FF" />
          <stop offset="1" stopColor="#0757F2" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" strokeWidth="5">
        <path fill={`url(#${ember})`} stroke={`url(#${ember})`} d="M78 36 L103 36 L106 42 L52 106 L93 152 L93 170 L77 170 L13 106 Z" />
        <path fill={`url(#${ember})`} stroke={`url(#${ember})`} d="M112 91 L143 77 L143 164 L112 177 Z" />
        <path fill={`url(#${ember})`} stroke={`url(#${ember})`} d="M158 31 L190 16 L190 131 L158 147 Z" />
        <path fill={`url(#${blue})`} stroke={`url(#${blue})`} d="M204 79 L233 67 L233 114 L204 128 Z" />
        <path fill={`url(#${blue})`} stroke={`url(#${blue})`} d="M220 35 L253 35 L319 106 L253 176 L217 176 L282 106 Z" />
      </g>
    </svg>
  );
}

export function Logo({
  className,
  tone = "default",
  asLink = true,
}: {
  className?: string;
  tone?: "default" | "inverse";
  asLink?: boolean;
}) {
  const content = (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="h-[1.375rem]" />
      <span
        className={cn(
          "font-brand text-[1.3125rem] font-bold leading-none tracking-[-0.02em]",
          tone === "inverse" ? "text-white" : "text-ink",
        )}
      >
        dev<span className={tone === "inverse" ? "text-brand-sky" : "text-accent"}>2scale</span>
      </span>
    </span>
  );

  if (!asLink) return <span className={cn("inline-flex", className)}>{content}</span>;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("tap inline-flex items-center rounded-md", className)}
    >
      {content}
    </Link>
  );
}
