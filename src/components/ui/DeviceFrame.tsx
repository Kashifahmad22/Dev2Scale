import Image from "next/image";
import type { Shot } from "@/data/work";
import { cn } from "@/lib/utils";

/*
 * Frames for REAL screenshots of client work (mock UI lives in
 * components/visuals). One hairline frame, media flush to its edge: no mats,
 * no bezels, no frame inside a frame. Colours follow the surrounding theme.
 */
export const FRAME = "overflow-hidden rounded border border-line bg-card";

/** Address bar: one hairline under it, no inner pill. */
export function FrameBar({ url, className }: { url?: string; className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-9 items-center gap-3 border-b border-line px-3.5", className)}>
      <span className="flex flex-none gap-1.5">
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
      </span>
      {url ? <span className="min-w-0 truncate font-mono text-xs text-ink-muted">{url}</span> : null}
    </div>
  );
}

function Screen({ shot, sizes, priority, className }: { shot: Shot; sizes: string; priority?: boolean; className?: string }) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      priority={priority}
      className={cn("block h-auto w-full", className)}
    />
  );
}

/**
 * The same site on desktop and phone, side by side in one browser frame. The
 * column ratio matches the captures (16:10 and 780×1688), so both fill the
 * frame edge to edge.
 */
export function ScreenPair({
  desktop,
  mobile,
  url,
  sizes,
  priority,
  className,
}: {
  desktop: Shot;
  mobile: Shot;
  url: string;
  /** Rendered width of the whole frame. */
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(FRAME, className)}>
      <FrameBar url={url} />
      <div className="grid grid-cols-[1.6fr_0.462fr]">
        <Screen shot={desktop} sizes={sizes} priority={priority} className="h-full object-cover object-left-top" />
        <div className="relative border-l border-line">
          <Image src={mobile.src} alt={mobile.alt} fill sizes="(min-width: 1024px) 180px, 24vw" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

/** Tall captures in one frame, split by hairlines, each with its caption underneath. */
export function ShotRow({
  shots,
  sizes,
  priority,
  captions = true,
  className,
}: {
  shots: Shot[];
  sizes: string;
  priority?: boolean;
  captions?: boolean;
  /** Grid columns, e.g. `grid-cols-3`. */
  className: string;
}) {
  return (
    <div className={cn("grid divide-x divide-line", className)}>
      {shots.map((shot) => (
        <figure key={shot.src} className="min-w-0">
          <Screen shot={shot} sizes={sizes} priority={priority} />
          {captions && shot.caption ? (
            <figcaption className="border-t border-line px-3 py-2.5 text-xs text-ink-muted sm:px-4 sm:text-sm">{shot.caption}</figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}

/** Top of a showcase card: one screenshot, or two tall creatives side by side, edge to edge. */
export function CardMedia({ shots, className }: { shots: Shot[]; className?: string }) {
  const pair = shots.length > 1;
  return (
    <div className={cn("grid aspect-[4/3] flex-none overflow-hidden border-b border-line sm:aspect-[16/9]", pair && "grid-cols-2 divide-x divide-line", className)}>
      {shots.map((shot) => (
        <div key={shot.src} className="relative overflow-hidden">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes={pair ? "(min-width: 1024px) 320px, 50vw" : "(min-width: 1024px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-500 ease-clean group-hover:scale-[1.02]"
          />
        </div>
      ))}
    </div>
  );
}

/** A real screenshot used as evidence: framed plainly, always captioned. */
export function EvidenceShot({ shot, className, sizes = "100vw" }: { shot: Shot; className?: string; sizes?: string }) {
  return (
    <figure className={cn(FRAME, className)}>
      <Screen shot={shot} sizes={sizes} />
      {shot.caption ? <figcaption className="border-t border-line px-4 py-3 text-sm text-ink-muted">{shot.caption}</figcaption> : null}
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
        "inline-flex items-center gap-2 rounded border px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.12em]",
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
