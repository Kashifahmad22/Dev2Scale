import { ArrowDown, ArrowRight, KeyRound } from "lucide-react";
import { basisLabels, type LaneId, type SystemDiagram, type SystemNode } from "@/data/systems";
import { cn } from "@/lib/utils";

const LANES: { id: LaneId; label: string; bar: string; text: string }[] = [
  { id: "trigger", label: "Trigger", bar: "bg-accent-bright", text: "text-accent-bright" },
  { id: "logic", label: "Logic / queue", bar: "bg-signal-bright", text: "text-signal-bright" },
  { id: "data", label: "Data / CRM", bar: "bg-white/70", text: "text-white/80" },
  { id: "fallback", label: "Fallback / human", bar: "bg-ember-bright", text: "text-ember-bright" },
];

/**
 * System architecture drawn from typed nodes and edges (data/systems.ts) on
 * the night dot-grid. Four lanes, read left to right (top to bottom on
 * phones); every edge is written out under its source node, so the wiring is
 * readable by a screen reader too. `dense` stacks the lanes two by two for
 * narrow frames.
 */
export function SystemDiagramSlot({
  diagram,
  dense = false,
  framed = true,
  className,
}: {
  diagram: SystemDiagram | null;
  dense?: boolean;
  framed?: boolean;
  className?: string;
}) {
  if (!diagram) return null;
  const { nodes, edges, lanes = {} } = diagram;
  const title = (id: string) => nodes.find((n) => n.id === id)?.title ?? id;

  return (
    <figure
      className={cn("relative overflow-hidden bg-night text-white", framed && "rounded-2xl border border-white/10", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.13)_1px,transparent_1px)] [background-size:18px_18px] opacity-60"
      />
      <div className={cn("relative", dense ? "p-4 sm:p-5" : "p-5 sm:p-7")}>
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className={cn("font-display font-semibold tracking-[-0.015em]", dense ? "text-lg" : "text-xl")}>{diagram.title}</span>
          <span className="text-xs text-white/70">{basisLabels[diagram.basis]}</span>
        </figcaption>

        <ol className={cn("mt-4 grid gap-3", dense ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-5")}>
          {LANES.map((lane, i) => (
            <li key={lane.id} className="relative flex min-w-0 flex-col">
              <p className={cn("flex items-center gap-2 text-xs font-medium", lane.text)}>
                <span aria-hidden className={cn("h-[3px] w-4 flex-none", lane.bar)} />
                {lanes[lane.id] ?? lane.label}
              </p>
              {!dense && i < LANES.length - 1 ? (
                <ArrowRight size={14} aria-hidden className="absolute -right-[1.05rem] top-0 hidden text-white/50 lg:block" />
              ) : null}
              <ul className="mt-2 flex flex-1 flex-col gap-2">
                {nodes
                  .filter((n) => n.lane === lane.id)
                  .map((n) => (
                    <Node key={n.id} node={n} dense={dense}>
                      {edges
                        .filter((e) => e.from === n.id)
                        .map((e) => (
                          <span
                            key={e.to}
                            className={cn(
                              "flex items-start gap-1.5 text-xs leading-4",
                              e.exception ? "text-ember-bright" : "text-white/70",
                            )}
                          >
                            <ArrowDown size={12} aria-hidden className="mt-0.5 flex-none -rotate-90" />
                            <span>
                              {e.label} → {title(e.to)}
                            </span>
                          </span>
                        ))}
                    </Node>
                  ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className={cn("flex flex-col gap-2.5 border-t border-white/10", dense ? "mt-4 pt-3" : "mt-6 pt-5 lg:flex-row lg:items-start lg:gap-8")}>
          <p className="inline-flex flex-none items-center gap-2 self-start rounded-full border border-signal-bright/40 px-3 py-1 text-xs font-medium text-signal-bright">
            <KeyRound size={13} aria-hidden /> {diagram.ownershipBadge}
          </p>
          <p className="text-sm leading-relaxed text-white/75">{diagram.tradeOffNote}</p>
        </div>
      </div>
    </figure>
  );
}

function Node({ node, dense, children }: { node: SystemNode; dense: boolean; children: React.ReactNode }) {
  return (
    <li
      className={cn(
        "flex-1 rounded-lg border bg-night-soft",
        dense ? "p-2.5" : "p-3.5",
        node.lane === "fallback" ? "border-dashed border-ember-bright/50" : "border-white/15",
      )}
    >
      <p className="text-sm font-semibold text-white">{node.title}</p>
      <p className="mt-0.5 text-xs leading-[1.125rem] text-white/70">{node.detail}</p>
      <span className="mt-2 block space-y-1 empty:hidden">{children}</span>
    </li>
  );
}
