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
  /** Where each tool's wire starts, its tangled way in, and the height it plugs in at. */
  tools: { at: Spot; path: string; port: number }[];
  /** The one line out, once per outcome: shared trunk, then its own branch. */
  outcomes: { at: Spot; path: string }[];
  /** Path length of each outcome, in SVG units: line and light keep one speed, so they leave as one and split at the branches. */
  lengths: number[];
}

/** Seconds the light takes from the mark to the furthest outcome (`flow-spark-out`: 34% of 5s). */
const SPARK_OUT = 1.7;

/** Tablets up, and phones held sideways (`wide`): left to right. */
const WIDE_ROWS = [30, 120, 210, 300];
const WIDE: Route = {
  width: 1000,
  height: 330,
  core: { x: 404, y: 100, width: 192, height: 130 },
  tools: [
    { at: [230, 30], port: 195, path: "M230 30C376 30 304 272 354 255S376 195 404 195" },
    { at: [300, 118], port: 135, path: "M300 118C348 118 314 38 352 54S376 135 404 135" },
    { at: [245, 206], port: 155, path: "M245 206C330 206 298 88 346 101S378 155 404 155" },
    { at: [315, 294], port: 175, path: "M315 294C366 294 316 178 354 197S380 175 404 175" },
  ],
  outcomes: WIDE_ROWS.map((y) => {
    const turn = y < 165 ? 14 : -14;
    return { at: [690, y], path: `M596 165H636Q650 165 650 ${165 - turn}V${y + turn}Q650 ${y} 664 ${y}H690` };
  }),
  lengths: [218, 128, 128, 218],
};

/** Phones held upright: down the page. Wires tumble through the left margin, then one line loops back under the mark. */
const TALL_ROWS = [344, 388, 432, 476];
const TALL: Route = {
  width: 350,
  height: 494,
  core: { x: 100, y: 180, width: 150, height: 90 },
  tools: [
    { at: [105, 18], port: 240, path: "M105 18C10 18 70 92 34 124S40 240 100 240" },
    { at: [150, 62], port: 220, path: "M150 62C60 62 4 66 10 134S50 220 100 220" },
    { at: [84, 106], port: 210, path: "M84 106C24 106 72 146 52 174S70 210 100 210" },
    { at: [96, 150], port: 230, path: "M96 150C44 150 6 158 18 190S60 230 100 230" },
  ],
  outcomes: TALL_ROWS.map((y) => ({
    at: [38, y],
    path: `M250 225H304Q330 225 330 251V272Q330 298 304 298H28Q12 298 12 314V${y - 12}Q12 ${y} 24 ${y}H38`,
  })),
  lengths: [513, 557, 601, 645],
};

/** Share of the line drawn when it reaches outcome `i`. */
const reach = ({ lengths }: Route, i: number) => (lengths[i] / Math.max(...lengths)).toFixed(3);

/** Label position for both routes; `wide` switches. */
const place = (tall: Spot, wide: Spot) =>
  ({
    "--tx": `${(tall[0] / TALL.width) * 100}%`,
    "--ty": `${(tall[1] / TALL.height) * 100}%`,
    "--wx": `${(wide[0] / WIDE.width) * 100}%`,
    "--wy": `${(wide[1] / WIDE.height) * 100}%`,
  }) as React.CSSProperties;

const LABEL = "absolute left-[var(--tx)] top-[var(--ty)] -translate-y-1/2 whitespace-nowrap pl-3.5 wide:top-[var(--wy)]";

/**
 * The heading as a drawing: tools sit unevenly and their wires tangle, the
 * framed mark takes them in, and a single line leaves it to reach four outcomes
 * in order. Scroll draws it in that order (`.flow` in globals.css), then light
 * makes the trip. CSS, with
 * `motion/ScrollDriver` where the browser needs help; complete and still with motion off.
 *
 * `--i` staggers the wires; `--at` lights each outcome as the line gets there.
 */
export function SystemFlow() {
  return (
    <div className="flow relative mx-auto aspect-[350/494] w-full max-w-[28rem] wide:aspect-[1000/330] wide:max-w-none">
      <div className="flow-clock">
        <Lines route={TALL} id="tall" className="wide:hidden" />
        <Lines route={WIDE} id="wide" className="hidden wide:block" />
      </div>

      <h3 className="sr-only">What you have now</h3>
      <ul>
        {systemFlow.inputs.map((label, i) => (
          <li
            key={label}
            style={place(TALL.tools[i].at, WIDE.tools[i].at)}
            className={cn(LABEL, "text-[1.1875rem] font-medium tracking-[-0.015em] text-ink-soft wide:left-auto wide:right-[calc(100%-var(--wx))] wide:pl-0 wide:pr-3 wide:max-lg:text-base lg:text-xl")}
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
            style={{ ...place(TALL.outcomes[i].at, WIDE.outcomes[i].at), "--ta": reach(TALL, i), "--wa": reach(WIDE, i) } as React.CSSProperties}
            className={cn(LABEL, "flow-outcome [--at:var(--ta)] text-[1.375rem] font-semibold tracking-[-0.025em] text-ink wide:left-[var(--wx)] wide:[--at:var(--wa)] wide:max-lg:pl-3 wide:max-lg:text-[1.1875rem] lg:pl-4 lg:text-2xl xl:text-[1.6875rem]")}
          >
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Lines({ route, id, className }: { route: Route; id: string; className?: string }) {
  const { width, height, core, tools, outcomes, lengths } = route;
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

        {tools.map(({ at, path, port }, i) => (
          <g key={path} style={{ "--i": i } as React.CSSProperties}>
            <path d={path} pathLength={100} strokeWidth={1.75} strokeOpacity={0.75} stroke={`url(#${ember})`} className="flow-in" />
            <circle cx={at[0]} cy={at[1]} r={3.5} fill="#FA5A1E" />
            <rect x={core.x - 2} y={port - 3} width={4} height={6} fill="#FA5A1E" className="flow-port" />
          </g>
        ))}
        <g style={{ "--run": longest } as React.CSSProperties}>
          {outcomes.map(({ path }) => (
            <path key={path} d={path} strokeWidth={2} stroke={`url(#${blue})`} className="flow-out" />
          ))}
        </g>
        <rect x={right - 2} y={core.y + core.height / 2 - 4} width={4} height={8} fill="#1C93FF" className="flow-power" />

        {/* Light: starts once the lines are drawn. */}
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
          {outcomes.map(({ path }) => (
            <path key={path} d={path} strokeWidth={3.5} stroke="#CFE6FF" style={{ "--run": longest } as React.CSSProperties} className="flow-spark-out" />
          ))}
        </g>
        {outcomes.map(({ at, path }, i) => (
          <g key={path} style={{ "--at": reach(route, i) } as React.CSSProperties} className="flow-arrive">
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
      </svg>
    </div>
  );
}
