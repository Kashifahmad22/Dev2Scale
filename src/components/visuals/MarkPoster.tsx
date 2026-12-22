import { markPolygons, type Point } from "@/lib/mark";

/** How far the solid recedes, in logo units. */
const DEPTH: Point = [20, 13];
const at = (points: Point[]) => points.map((p) => p.join(",")).join(" ");

/**
 * The mark as a lit glass solid, drawn in plain SVG. It is the first paint on
 * every device and the final picture on phones, under reduced motion and
 * without WebGL. No script, no image request.
 */
export function MarkPoster({ className }: { className?: string }) {
  return (
    <svg viewBox="-6 0 366 208" aria-hidden className={className}>
      <defs>
        <linearGradient id="mp-face" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#27324F" />
          <stop offset="0.42" stopColor="#0C1328" />
          <stop offset="1" stopColor="#050812" />
        </linearGradient>
        <linearGradient id="mp-ember" gradientUnits="userSpaceOnUse" x1="0" y1="16" x2="60" y2="190">
          <stop offset="0" stopColor="#FFA81F" />
          <stop offset="1" stopColor="#FA5A1E" />
        </linearGradient>
        <linearGradient id="mp-blue" gradientUnits="userSpaceOnUse" x1="260" y1="30" x2="300" y2="190">
          <stop offset="0" stopColor="#1C93FF" />
          <stop offset="1" stopColor="#0757F2" />
        </linearGradient>
        <linearGradient id="mp-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {markPolygons.map(({ side, points }, k) => {
        const paint = `url(#mp-${side})`;
        return (
          <g key={k} strokeLinejoin="round">
            <polygon points={at(points.map(([x, y]) => [x + DEPTH[0], y + DEPTH[1]] as const))} fill={paint} opacity={0.9} />
            {points.map((a, i) => {
              const b = points[(i + 1) % points.length];
              // Lit by where the edge faces: undersides glow, tops stay dark.
              const lit = Math.abs(b[0] - a[0]) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
              return (
                <g key={i}>
                  <polygon points={at([a, b, [b[0] + DEPTH[0], b[1] + DEPTH[1]], [a[0] + DEPTH[0], a[1] + DEPTH[1]]])} fill={paint} />
                  <polygon points={at([a, b, [b[0] + DEPTH[0], b[1] + DEPTH[1]], [a[0] + DEPTH[0], a[1] + DEPTH[1]]])} fill="#050812" opacity={0.25 + 0.5 * (1 - lit)} />
                </g>
              );
            })}
            <polygon points={at(points)} fill="url(#mp-face)" stroke={paint} strokeWidth={1.6} />
            <polygon points={at(points)} fill="url(#mp-sheen)" />
          </g>
        );
      })}
    </svg>
  );
}
