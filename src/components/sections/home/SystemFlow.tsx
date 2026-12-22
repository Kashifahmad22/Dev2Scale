"use client";

import { useState } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { WorldSlot } from "@/components/world/WorldSlot";
import { systemFlow } from "@/data/home";
import { cn } from "@/lib/utils";

/** Tile centres, in quarters of the diagram height (four equal rows). */
const Y = [12.5, 37.5, 62.5, 87.5];
const TILE = "flex h-14 items-center border border-line-dark bg-night-soft px-3.5 text-support font-medium leading-tight text-white transition-colors duration-200 lg:h-[3.75rem] lg:px-5 lg:text-base";

/**
 * Four scattered inputs, one core, four outcomes. Light travels along the
 * lines; pointing at an input or an outcome brightens its own line. Nothing
 * needs a click, and the diagram reads the same with motion off.
 */
export function SystemFlow() {
  const [hot, setHot] = useState<string | null>(null);
  const wire = (id: string) => ({ onPointerEnter: () => setHot(id), onPointerLeave: () => setHot(null) });

  return (
    <div className="grid items-center gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(2.5rem,0.42fr)_auto_minmax(2.5rem,0.42fr)_minmax(0,1fr)]">
      <div>
        <h3 className="label mb-3 font-mono text-[#FF8A5C] md:sr-only">What you have now</h3>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3.5">
          {systemFlow.inputs.map((t, i) => (
            <li key={t} {...wire(`in${i}`)} className={cn(TILE, "border-l-2 border-l-brand-orange hover:border-brand-orange")}>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <Wires side="in" hot={hot} />

      <div className="relative mx-auto grid w-full place-items-center gap-3 border border-line-dark bg-[radial-gradient(60%_80%_at_20%_100%,rgba(250,90,30,0.14),transparent),radial-gradient(60%_80%_at_80%_0%,rgba(7,87,242,0.22),transparent)] px-4 py-5 text-center md:w-auto md:py-8 lg:px-6">
        <WorldSlot scene="mark" className="h-28 w-56 md:h-32 md:w-44 lg:h-52 lg:w-[22rem]">
          <LogoMark className="h-14 lg:h-[4.75rem]" />
        </WorldSlot>
        <p className="text-support font-semibold text-white">Build · Automate · Grow</p>
      </div>

      <Wires side="out" hot={hot} />

      <div>
        <h3 className="label mb-3 font-mono text-signal-bright md:sr-only">What you get</h3>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3.5">
          {systemFlow.outputs.map((t, i) => (
            <li key={t} {...wire(`out${i}`)} className={cn(TILE, "border-r-2 border-r-brand-sky hover:border-brand-sky")}>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Wires({ side, hot }: { side: "in" | "out"; hot: string | null }) {
  const paint = side === "in" ? "url(#wire-in)" : "url(#wire-out)";
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="hidden h-full w-full md:block">
      <defs>
        <linearGradient id={`wire-${side}`} gradientUnits="userSpaceOnUse" x1="0" x2="100" y1="0" y2="0">
          <stop offset="0" stopColor={side === "in" ? "#FFA81F" : "#0757F2"} />
          <stop offset="1" stopColor={side === "in" ? "#FA5A1E" : "#1C93FF"} />
        </linearGradient>
      </defs>
      {Y.map((y, i) => {
        const end = 38 + i * 8;
        const d = side === "in" ? `M0 ${y} C55 ${y} 45 ${end} 100 ${end}` : `M0 ${end} C55 ${end} 45 ${y} 100 ${y}`;
        const on = hot === `${side}${i}`;
        return (
          <g key={y} fill="none" stroke={paint}>
            <path d={d} vectorEffect="non-scaling-stroke" strokeWidth={on ? 2.5 : 1.25} opacity={on ? 1 : 0.45} className="transition-opacity duration-200" />
            <path
              d={d}
              pathLength={100}
              strokeDasharray="10 100"
              strokeWidth={on ? 4 : 2.5}
              vectorEffect="non-scaling-stroke"
              style={{ animationDelay: `${i * -0.8}s` }}
              className="motion-safe:animate-energy-run motion-reduce:hidden"
            />
          </g>
        );
      })}
    </svg>
  );
}
