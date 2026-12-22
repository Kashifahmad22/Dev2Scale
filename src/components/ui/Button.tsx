import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn, isExternalHref, opensNewTab } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "outline-inverse" | "ember";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover hover:shadow-[0_14px_30px_-18px_rgba(7,87,242,0.9)]",
  secondary: "border border-strong bg-transparent text-ink hover:border-ink hover:bg-ink/[0.03]",
  ghost: "text-ink hover:text-accent px-0",
  inverse: "bg-white text-obsidian hover:bg-[#EDF1F8] hover:shadow-[0_16px_34px_-18px_rgba(250,90,30,0.7)]",
  "outline-inverse": "border border-white/25 text-white/90 hover:border-white/50 hover:bg-white/5",
  // The one attention colour. Obsidian text: white on ember fails contrast.
  ember: "bg-gradient-to-r from-brand-amber to-brand-orange text-obsidian hover:shadow-[0_14px_40px_-12px_rgba(250,90,30,0.8)]",
};

const SIZES: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  /** Trailing arrow: "right" (default for primary), "external", or none. */
  arrow?: "right" | "external" | false;
}

type LinkButtonProps = BaseProps & {
  href: string;
  "aria-label"?: string;
};

type NativeButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * Site-wide button. With `href` it renders next/link for internal routes and
 * an <a> (new tab for web URLs) for external ones; otherwise a <button>.
 * No client JS required — hover motion is CSS only.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const arrow = props.arrow ?? (variant === "primary" || variant === "inverse" || variant === "ember" ? "right" : false);
  const ghost = variant === "ghost";

  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium",
    // Pills are for primary actions; everything else is square-cut.
    !ghost && (variant === "secondary" || variant === "outline-inverse" ? "rounded" : "rounded-full"),
    "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-clean active:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    !ghost && SIZES[size],
    ghost && "h-auto text-[0.9375rem]",
    className,
  );

  const icon =
    arrow === "right" && variant === "ember" ? (
      <span aria-hidden className={cn("grid flex-none place-items-center rounded-full bg-white", size === "sm" ? "-mr-2 h-7 w-7" : "-mr-4 h-10 w-10")}>
        <ArrowRight size={16} strokeWidth={2.25} className="transition-transform duration-200 ease-clean group-hover:translate-x-0.5" />
      </span>
    ) : arrow === "right" ? (
      <ArrowRight
        size={17}
        strokeWidth={2}
        aria-hidden
        className="transition-transform duration-200 ease-clean group-hover:translate-x-0.5"
      />
    ) : arrow === "external" ? (
      <ArrowUpRight
        size={17}
        strokeWidth={2}
        aria-hidden
        className="transition-transform duration-200 ease-clean group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    ) : null;

  if (typeof props.href === "string") {
    const { href } = props;
    const label = props["aria-label"];
    if (isExternalHref(href)) {
      const newTab = opensNewTab(href);
      return (
        <a
          href={href}
          className={classes}
          aria-label={label}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
          {icon}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={label}>
        {children}
        {icon}
      </Link>
    );
  }

  const rest: React.ButtonHTMLAttributes<HTMLButtonElement> = { ...props };
  for (const key of ["variant", "size", "className", "children", "arrow", "href"] as const) {
    delete (rest as Record<string, unknown>)[key];
  }
  return (
    <button type={rest.type ?? "button"} className={classes} {...rest}>
      {children}
      {icon}
    </button>
  );
}

/** Inline text link with an animated underline. */
export function TextLink({
  href,
  children,
  className,
  tone = "accent",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "accent" | "ink" | "light";
}) {
  const classes = cn(
    "group inline-flex items-center gap-1.5 font-medium",
    tone === "accent" && "text-accent hover:text-accent-hover",
    tone === "ink" && "text-ink hover:text-accent",
    tone === "light" && "text-white hover:text-white",
    className,
  );
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <ArrowRight
        size={15}
        aria-hidden
        className="transition-transform duration-200 ease-clean group-hover:translate-x-0.5"
      />
    </>
  );
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(opensNewTab(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
