import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { industries } from "@/content/home";

/** Who we help — an open, ruled list: the business, its need, where it usually starts. */
export function Industries() {
  return (
    <RevealGroup as="ul" className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((ind, i) => (
        <RevealItem as="li" key={ind.name} className="border-t border-ink/15 pb-8 pt-5 sm:pb-10 sm:pt-6">
          <p className="font-mono text-xs text-ink-muted">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 font-display text-[1.5rem] font-medium leading-tight tracking-[-0.025em] text-ink sm:mt-3 sm:text-[1.75rem]">
            {ind.name}
          </h3>
          <p className="mt-3 text-support text-ink-soft">{ind.need}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">
            <span className="font-medium text-ink">Often starts with: </span>
            {ind.typical.join(" · ")}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
