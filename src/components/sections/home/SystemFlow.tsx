import { LogoMark } from "@/components/ui/Logo";
import { systemFlow } from "@/data/home";
import { cn } from "@/lib/utils";

type Spot = readonly [x: number, y: number];

interface Route {
  /** SVG units; the stage keeps this ratio, so labels placed in % stay on their lines. */
  width: number;
  height: number;
  /** The framed mark. Wires plug into its left edge; one line leaves its right edge. */
  core: { x: number; y: number; width: number; height: number };
  /** Port heights on the left edge. */
  ports: number[];
  /** Where each tool's wire starts, and its tangled way to a port. */
  tools: { at: Spot; path: string }[];
  /** The one line out, once per outcome: shared trunk, then its own branch. */
  outcomes: { at: Spot; path: string }[];
  /** Path length of each outcome, in SVG units: light keeps one speed, so it leaves as one and splits at the branches. */
  lengths: number[];
}

/** Seconds the light takes from the mark to the furthest outcome (`flow-spark-out`: 34% of 5s). */
const SPARK_OUT = 1.7;

/** From `md`: left to right. */
const WIDE_ROWS = [30, 107, 183, 260];
const WIDE: Route = {
  width: 1000,
  height: 290,
  core: { x: 408, y: 83, width: 184, height: 124 },
  ports: [121, 137, 153, 169],
  tools: [
    { at: [230, 30], path: "M230 30C376 30 306 236 356 222S380 169 408 169" },
    { at: [300, 105], path: "M300 105C348 105 316 38 354 52S380 121 408 121" },
    { at: [245, 180], path: "M245 180C330 180 300 80 348 91S382 137 408 137" },
    { at: [315, 255], path: "M315 255C366 255 318 156 356 172S384 153 408 153" },
  ],
  outcomes: WIDE_ROWS.map((y) => {
    const turn = y < 145 ? 14 : -14;
    return { at: [690, y], path: `M592 145H636Q650 145 650 ${145 - turn}V${y + turn}Q650 ${y} 664 ${y}H690` };
  }),
  lengths: [202, 125, 125, 202],
};

/** Phones: down the page. Wires tumble through the left margin, then one line loops back under the mark. */
const TALL_ROWS = [344, 388, 432, 476];
const TALL: Route = {
  width: 350,
  height: 494,
  core: { x: 100, y: 180, width: 150, height: 90 },
  ports: [210, 220, 230, 240],
  tools: [
    { at: [105, 18], path: "M105 18C10 18 70 92 34 124S40 240 100 240" },
    { at: [150, 62], path: "M150 62C60 62 4 66 10 134S50 220 100 220" },
    { at: [84, 106], path: "M84 106C24 106 72 146 52 174S70 210 100 210" },
    { at: [96, 150], path: "M96 150C44 150 6 158 18 190S60 230 100 230" },
  ],
  outcomes: TALL_ROWS.map((y) => ({
    at: [38, y],
    path: `M250 225H304Q330 225 330 251V272Q330 298 304 298H28Q12 298 12 314V${y - 12}Q12 ${y} 24 ${y}H38`,
  })),
  lengths: [513, 557, 601, 645],
};

/** Label position for both routes; `md` switches. */
const place = (tall: Spot, wide: Spot) =>
  ({
    "--tx": `${(tall[0] / TALL.width) * 100}%`,
    "--ty": `${(tall[1] / TALL.height) * 100}%`,
    "--wx": `${(wide[0] / WIDE.width) * 100}%`,
    "--wy": `${(wide[1] / WIDE.height) * 100}%`,
  }) as React.CSSProperties;

const LABEL = "absolute left-[var(--tx)] top-[var(--ty)] -translate-y-1/2 whitespace-nowrap pl-3.5 md:top-[var(--wy)]";

/**
 * The heading as a drawing: tools sit unevenly and their wires tangle, the
 * framed mark takes them in, and a single line leaves it to reach four outcomes
 * in order. Scroll draws it in that order (`.flow` in globals.css), then light
 * makes the trip. CSS only; complete and still with motion off.
 */
export function SystemFlow() {
  return (
    <div className="flow relative mx-auto aspect-[350/494] w-full max-w-[28rem] md:aspect-[1000/290] md:max-w-none">
      <Lines route={TALL} id="tall" className="md:hidden" />
      <Lines route={WIDE} id="wide" className="hidden md:block" />

      <h3 className="sr-only">What you have now</h3>
      <ul>
        {systemFlow.inputs.map((label, i) => (
          <li
            key={label}
            style={place(TALL.tools[i].at, WIDE.tools[i].at)}
            className={cn(LABEL, "text-[1.1875rem] font-medium tracking-[-0.015em] text-ink-soft md:left-auto md:right-[calc(100%-var(--wx))] md:pl-0 md:pr-3 md:text-base lg:text-xl")}
          >
            {label}
          </li>
        ))}
      </ul>

      <h3 className="sr-only">What you get</h3>
      <ul>
        {systemFlow.outputs.map((label, i) => (
          <li
            key={label}
            style={place(TALL.outcomes[i].at, WIDE.outcomes[i].at)}
            className={cn(LABEL, "flow-outcome text-[1.375rem] font-semibold tracking-[-0.025em] text-ink md:left-[var(--wx)] md:pl-3 md:text-[1.1875rem] lg:pl-4 lg:text-2xl xl:text-[1.6875rem]")}
          >
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Lines({ route, id, className }: { route: Route; id: string; className?: string }) {
  const { width, height, core, ports, tools, outcomes, lengths } = route;
  const longest = Math.max(...lengths);
  const right = core.x + core.width;
  const [ember, blue] = [`flow-ember-${id}`, `flow-blue-${id}`];
  return (
    <div aria-hidden className={cn("absolute inset-0", className)}>
      <div
        className="absolute rounded-2xl bg-line p-px"
        style={{
          left: `${(core.x / width) * 100}%`,
          top: `${(core.y / height) * 100}%`,
          width: `${(core.width / width) * 100}%`,
          height: `${(core.height / height) * 100}%`,
        }}
      >
        <span className="flow-power absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-orange via-white/15 to-brand-sky" />
        <div className="relative flex h-full items-center justify-center rounded-[5px] bg-card">
          <div className="flow-mark w-[60%] flex-none">
            <LogoMark className="h-auto w-full" />
          </div>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} fill="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={ember} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={core.x} y2={core.y}>
            <stop offset="0.3" stopColor="#FFA81F" />
            <stop offset="1" stopColor="#FA5A1E" />
          </linearGradient>
          <linearGradient id={blue} gradientUnits="userSpaceOnUse" x1={right} y1="0" x2={right + core.width * 0.6} y2={height}>
            <stop offset="0" stopColor="#0757F2" />
            <stop offset="0.6" stopColor="#1C93FF" />
          </linearGradient>
        </defs>

        {tools.map(({ at, path }) => (
          <g key={path}>
            <path d={path} pathLength={100} strokeWidth={1.75} strokeOpacity={0.75} stroke={`url(#${ember})`} className="flow-in" />
            <circle cx={at[0]} cy={at[1]} r={3.5} fill="#FA5A1E" />
          </g>
        ))}
        {outcomes.map(({ path }) => (
          <path key={path} d={path} pathLength={100} strokeWidth={2} stroke={`url(#${blue})`} className="flow-out" />
        ))}
        {ports.map((y) => (
          <rect key={y} x={core.x - 2} y={y - 2.5} width={4} height={5} fill="#FA5A1E" />
        ))}
        <rect x={right - 2} y={core.y + core.height / 2 - 4} width={4} height={8} fill="#1C93FF" />

        {/* Shown once the lines are drawn. */}
        <g className="flow-late">
          {tools.map(({ path }, i) => (
            <path
              key={path}
              d={path}
              pathLength={100}
              strokeWidth={3}
              stroke={`url(#${ember})`}
              style={{ animationDelay: `${[0, 0.3, 0.12, 0.42][i]}s` }}
              className="flow-spark-in"
            />
          ))}
          {outcomes.map(({ at, path }, i) => (
            <g key={path}>
              <path d={path} strokeWidth={3.5} stroke="#CFE6FF" style={{ "--run": -longest } as React.CSSProperties} className="flow-spark-out" />
              <rect
                x={at[0] - 3.5}
                y={at[1] - 3.5}
                width={7}
                height={7}
                fill="#1C93FF"
                style={{ animationDelay: `${((lengths[i] / longest - 1) * SPARK_OUT).toFixed(2)}s` }}
                className="flow-node"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
