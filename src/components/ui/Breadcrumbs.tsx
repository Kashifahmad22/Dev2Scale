import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href: string;
}

/** Visible breadcrumb trail. Pair with breadcrumbSchema() for JSON-LD. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-ink-soft">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="tap transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                  <ChevronRight size={14} aria-hidden className="text-ink-muted/60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
