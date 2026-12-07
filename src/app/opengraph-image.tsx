import { ImageResponse } from "next/og";

// Edge runtime: avoids a @vercel/og Node-runtime path bug on Windows and is fast everywhere.
export const runtime = "edge";
export const alt = "Dev2Scale — Build. Automate. Grow.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MARK_PATHS: { d: string; fill: "e" | "b" }[] = [
  { d: "M78 36 L103 36 L106 42 L52 106 L93 152 L93 170 L77 170 L13 106 Z", fill: "e" },
  { d: "M112 91 L143 77 L143 164 L112 177 Z", fill: "e" },
  { d: "M158 31 L190 16 L190 131 L158 147 Z", fill: "e" },
  { d: "M204 79 L233 67 L233 114 L204 128 Z", fill: "b" },
  { d: "M220 35 L253 35 L319 106 L253 176 L217 176 L282 106 Z", fill: "b" },
];

/** Default social card for every page (pages inherit it via the file convention). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070B1F",
          backgroundImage:
            "radial-gradient(circle at 0% 100%, rgba(250,90,30,0.35), transparent 45%), radial-gradient(circle at 100% 0%, rgba(28,147,255,0.22), transparent 45%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="104" height="55" viewBox="8 12 316 168">
            <defs>
              <linearGradient id="e" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFA81F" />
                <stop offset="1" stopColor="#FA5A1E" />
              </linearGradient>
              <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1C93FF" />
                <stop offset="1" stopColor="#0757F2" />
              </linearGradient>
            </defs>
            {MARK_PATHS.map((p) => (
              <path key={p.d} d={p.d} fill={`url(#${p.fill})`} stroke={`url(#${p.fill})`} strokeWidth={5} strokeLinejoin="round" />
            ))}
          </svg>
          <div style={{ display: "flex", fontSize: 48, fontWeight: 700, color: "#FFFFFF", letterSpacing: -1.5 }}>
            dev<span style={{ color: "#1C93FF" }}>2scale</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.02, letterSpacing: -3 }}>
          <div style={{ display: "flex" }}>
            Build<span style={{ marginLeft: 24, color: "#3D9BFF" }}>better.</span>
          </div>
          <div style={{ display: "flex" }}>
            Automate<span style={{ marginLeft: 24, color: "#5CD0E3" }}>smarter.</span>
          </div>
          <div style={{ display: "flex" }}>
            Grow<span style={{ marginLeft: 24, color: "#FF8A2A" }}>faster.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.6)" }}>
          <span>Websites · Automation & AI · Performance marketing</span>
          <span>dev2scale.com</span>
        </div>
      </div>
    ),
    size,
  );
}
