import { DialDriver } from "@/components/sections/home/DialDriver";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/agency";
import { cn } from "@/lib/utils";

/** Tick marks every 1.4° along the arc; every tenth sits under a card. */
const TICKS = Array.from({ length: 101 }, (_, i) => i - 20);

function Ticks() {
  return (
    <>
      {TICKS.map((t) => (
        <line key={t} x1="720" x2="720" y1={t % 10 === 0 ? 8 : 18} y2="40" transform={`rotate(${t * 1.4} 720 2320)`} />
      ))}
    </>
  );
}

/**
 * How a project runs. The five cards turn along a wide arc as the page scrolls,
 * forwards and back, on every device; CSS does the layout (globals.css, `.dial`)
 * and DialDriver only supplies the position. Reduced motion and no-JS visitors
 * get the same cards as a numbered list.
 */
export function ArcDial() {
  return (
    <section id="how-we-work" aria-labelledby="how-title" className="dial relative">
      <DialDriver />
      <noscript>
        <i className="no-js" hidden />
      </noscript>
      <div className="dial-stage py-8 lg:py-[3.25rem]">
        <Container className="dial-head relative z-10 dial:text-center">
          <Eyebrow className="dial-eyebrow dial:justify-center">How we work</Eyebrow>
          <h2 id="how-title" className="mt-3 text-[clamp(1.75rem,1.35rem+1.1vw,2.25rem)] leading-[1.08] tracking-[-0.035em]">
            Five steps. <span className="text-ink-muted">You approve each&nbsp;one.</span>
          </h2>
          <TextLink href="/process" className="mt-1 min-h-11 text-support">
            The full process
          </TextLink>
        </Container>

        <svg viewBox="0 0 1440 420" aria-hidden preserveAspectRatio="xMidYMin slice" className="dial-arc pointer-events-none absolute inset-x-0 hidden w-full">
          <defs>
            <linearGradient id="dial-lit" gradientUnits="userSpaceOnUse" x1="560" x2="880" y1="0" y2="0">
              <stop offset="0" stopColor="#FA5A1E" stopOpacity="0" />
              <stop offset="0.25" stopColor="#FA5A1E" />
              <stop offset="0.75" stopColor="#1C93FF" />
              <stop offset="1" stopColor="#1C93FF" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="dial-glow">
              <stop offset="0" stopColor="#FA5A1E" stopOpacity="0.32" />
              <stop offset="1" stopColor="#0757F2" stopOpacity="0" />
            </radialGradient>
            <mask id="dial-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="420">
              <g className="dial-ticks" stroke="#fff" strokeWidth="3">
                <Ticks />
              </g>
            </mask>
          </defs>
          <g className="dial-ticks" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
            <Ticks />
          </g>
          <ellipse cx="720" cy="24" rx="190" ry="34" fill="url(#dial-glow)" />
          <rect x="560" width="320" height="60" fill="url(#dial-lit)" mask="url(#dial-mask)" />
        </svg>

        <ol className="dial-cards mx-auto mt-3 grid max-w-container gap-3 px-5 sm:px-8 lg:px-10">
          {processSteps.map((s, i) => (
            <li
              key={s.title}
              style={{ "--i": i } as React.CSSProperties}
              className="dial-card grid grid-cols-[5.5rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)] overflow-hidden border border-line bg-card dial-flip dial:shadow-soft"
            >
              <div className={cn("dial-top relative overflow-hidden text-white dial-face", i === 0 ? "bg-brand-orange" : "bg-night")}>
                <span aria-hidden className="dial-lit absolute inset-0 hidden bg-brand-orange" />
                <span
                  aria-hidden
                  className="dial-numeral absolute -bottom-[0.2em] -left-[0.05em] text-[5.5rem] font-extrabold sm:text-[8rem] leading-none tracking-[-0.08em]"
                >
                  {s.index}
                </span>
                <span className="label absolute right-4 top-4 hidden bg-void px-2 py-1 font-mono text-white dial:block">Step {i + 1}</span>
              </div>
              <div className="flex flex-1 flex-col p-4 dial:md:p-6">
                <h3 className="text-xl font-bold tracking-[-0.03em] dial:md:text-[1.625rem]">{s.title}</h3>
                <p className="mt-1 text-support text-ink-soft dial:mt-2">{s.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
