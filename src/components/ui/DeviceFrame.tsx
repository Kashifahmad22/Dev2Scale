import Image from "next/image";
import type { Shot } from "@/content/work";
import { cn } from "@/lib/utils";

/**
 * Frames for REAL screenshots of client work (never mock UI — that lives in
 * components/visuals). The image keeps its true aspect ratio; nothing is
 * stretched or retouched.
 */
export function BrowserFrame({
  shot,
  url,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  tone = "light",
}: {
  shot: Shot;
  url?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border shadow-soft",
        tone === "dark" ? "border-white/10 bg-[#141b33]" : "border-ink/10 bg-card",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-8 items-center gap-3 border-b px-3 sm:h-9",
          tone === "dark" ? "border-white/10" : "border-ink/10 bg-paper/70",
        )}
        aria-hidden
      >
        <span className="flex flex-none gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        </span>
        {url ? (
          <span
            className={cn(
              "mx-auto min-w-0 truncate rounded-md px-3 py-0.5 font-mono text-[0.6875rem]",
              tone === "dark" ? "bg-white/5 text-white/50" : "bg-card text-ink-muted",
            )}
          >
            {url}
          </span>
        ) : null}
        {url ? <span className="w-[2.6rem] flex-none max-[359px]:hidden" /> : null}
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

export function PhoneFrame({
  shot,
  className,
  sizes = "(min-width: 1024px) 18vw, 45vw",
  priority = false,
  crop = false,
}: {
  shot: Shot;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Show the top of a tall screenshot in a fixed 9:19.5 screen. */
  crop?: boolean;
}) {
  return (
    <div className={cn("h-fit self-start rounded-[2rem] bg-[#0e1430] p-[0.4rem] shadow-soft ring-1 ring-black/10", className)}>
      <div className={cn("relative overflow-hidden rounded-[1.65rem] bg-card", crop && "aspect-[9/19.5]")}>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
          className={cn("block w-full", crop ? "h-full object-cover object-top" : "h-auto")}
        />
      </div>
    </div>
  );
}

/** A real screenshot used as evidence: framed plainly, always captioned. */
export function EvidenceShot({ shot, className, sizes = "100vw" }: { shot: Shot; className?: string; sizes?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border border-ink/10 bg-card">
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} className="block h-auto w-full" />
      </div>
      {shot.caption ? <figcaption className="mt-3 text-sm text-ink-muted">{shot.caption}</figcaption> : null}
    </figure>
  );
}

/** Client work vs. prototype — the distinction is always visible. */
export function StatusTag({
  status,
  tone = "light",
  className,
}: {
  status: "client-project" | "prototype";
  tone?: "light" | "dark";
  className?: string;
}) {
  const proto = status === "prototype";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em]",
        tone === "dark"
          ? proto
            ? "border-white/25 text-white/70"
            : "border-signal-bright/40 text-signal-bright"
          : proto
            ? "border-dashed border-ink/30 text-ink-soft"
            : "border-accent/30 bg-accent-soft text-accent",
        className,
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", proto ? "bg-current opacity-60" : "bg-current")} />
      {proto ? "Prototype · demonstration" : "Client project"}
    </span>
  );
}
