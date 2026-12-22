import { LogoMark } from "@/components/ui/Logo";
import { systemFlow } from "@/data/home";
import { cn } from "@/lib/utils";

type Spot = readonly [x: number, y: number];

interface Route {
  /** SVG units; the stage keeps this ratio, so labels placed in % stay on their lines. */
  width: number;
  height: number;
  /** The mark, placed so the wires meet the tips of its chevrons. */
  mark: { x: number; y: number; width: number };
  /** Where each tool's wire starts, and its tangled way to the left tip. */
  tools: { at: Spot; path: string }[];
  /** The one line out of the right tip, once per outcome: shared trunk, then its own branch. */
  outcomes: { at: Spot; path: string }[];
  /** Path length of each outcome, in SVG units: light keeps one speed, so it leaves as one and splits at the branches. */
  lengths: number[];
}

/** Seconds the light takes from the mark to the furthest outcome (`flow-spark-out`: 34% of 5s). */
const SPARK_OUT = 1.7;

/** Desktop: left to right. */
const WIDE_ROWS = [30, 107, 183, 260];
const WIDE: Route = {
  width: 1000,
  height: 290,
  mark: { x: 422.6, y: 100.4, width: 150 },
  tools: [
    { at: [230, 30], path: "M230 30C385 30 318 232 372 218S398 145 425 145" },
    { at: [300, 105], path: "M300 105C350 105 322 36 364 50S396 145 425 145" },
    { at: [245, 180], path: "M245 180C330 180 308 76 356 88S396 145 425 145" },
    { at: [315, 255], path: "M315 255C372 255 322 150 368 172S404 145 425 145" },
  ],
  outcomes: WIDE_ROWS.map((y) => {
    const turn = y < 145 ? 14 : -14;
    return { at: [690, y], path: `M570 145H636Q650 145 650 ${145 - turn}V${y + turn}Q650 ${y} 664 ${y}H690` };
  }),
  lengths: [224, 147, 147, 224],
};

/** Phones: down the page. Wires tumble through the left margin, then one line loops back under the mark. */
const TALL_ROWS = [334, 378, 422, 466];
const TALL: Route = {
  width: 350,
  height: 484,
  mark: { x: 115, y: 186.3, width: 120 },
  tools: [
    { at: [105, 18], path: "M105 18C10 18 70 92 34 122S36 222 117 222" },
    { at: [150, 62], path: "M150 62C60 62 4 66 10 132S62 222 117 222" },
    { at: [84, 106], path: "M84 106C24 106 72 146 52 176S84 222 117 222" },
    { at: [96, 150], path: "M96 150C44 150 6 158 20 190S72 222 117 222" },
  ],
  outcomes: TALL_ROWS.map((y) => ({
    at: [38, y],
    path: `M233 222H304Q330 222 330 248V262Q330 288 304 288H28Q12 288 12 304V${y - 12}Q12 ${y} 24 ${y}H38`,
  })),
  lengths: [523, 567, 611, 655],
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
 * mark pulls them in at one tip, and a single line leaves the other to reach
 * four outcomes in order. Scroll draws the lines, then light makes the trip
 * (`.flow` in globals.css). CSS only; complete and still with motion off.
 */
export function SystemFlow() {
  return (
    <div className="flow relative mx-auto aspect-[350/484] w-full max-w-[28rem] md:aspect-[1000/290] md:max-w-none">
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
  const { width, height, mark, tools, outcomes, lengths } = route;
  const longest = Math.max(...lengths);
  const [ember, blue] = [`flow-ember-${id}`, `flow-blue-${id}`];
  return (
    <div aria-hidden className={cn("absolute inset-0", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} fill="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={ember} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={mark.x} y2={mark.y}>
            <stop offset="0.3" stopColor="#FFA81F" />
            <stop offset="1" stopColor="#FA5A1E" />
          </linearGradient>
          <linearGradient id={blue} gradientUnits="userSpaceOnUse" x1={mark.x + mark.width} y1="0" x2={mark.x + mark.width * 1.6} y2={height}>
            <stop offset="0" stopColor="#0757F2" />
            <stop offset="0.6" stopColor="#1C93FF" />
          </linearGradient>
        </defs>

        {tools.map(({ at, path }, i) => (
          <g key={path} stroke={`url(#${ember})`}>
            <path d={path} pathLength={100} strokeWidth={1.5} strokeOpacity={0.6} className="flow-in" />
            <path d={path} pathLength={100} strokeWidth={3} style={{ animationDelay: `${[0, 0.3, 0.12, 0.42][i]}s` }} className="flow-spark-in" />
            <circle cx={at[0]} cy={at[1]} r={3.5} fill="#FA5A1E" stroke="none" />
          </g>
        ))}
        {outcomes.map(({ path }) => (
          <path key={path} d={path} pathLength={100} strokeWidth={2} stroke={`url(#${blue})`} className="flow-out" />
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
      </svg>
      <div
        className="flow-mark absolute"
        style={{ left: `${(mark.x / width) * 100}%`, top: `${(mark.y / height) * 100}%`, width: `${(mark.width / width) * 100}%` }}
      >
        <LogoMark className="h-auto w-full" />
      </div>
    </div>
  );
}
