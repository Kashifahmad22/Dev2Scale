import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href: string;
}

/** Visible breadcrumb trail. Pair with breadcrumbSchema() for JSON-LD. */
export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-white/55" : "text-ink-muted"}`}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={dark ? "text-white/85" : "text-ink-soft"}>
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className={`transition-colors ${dark ? "hover:text-white" : "hover:text-accent"}`}>
                    {item.label}
                  </Link>
                  <ChevronRight size={14} aria-hidden className={dark ? "text-white/30" : "text-ink-muted/60"} />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
