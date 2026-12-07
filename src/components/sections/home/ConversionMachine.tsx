"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
  Tag,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/motion/TextReveal";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { EASE_CLEAN } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Chapter 3 — Envision. One lead travels Attract → Convert → Respond →
 * Qualify → Close, and the journey's gaps close as it goes. A short narrated
 * sequence, not a scroll scene: it plays once while the machine is in view
 * (progress on every station; pauses on hover, on the pause button or when the
 * visitor picks a station) and ends with every gap closed. Reduced motion: no
 * autoplay, the visitor steps through. The same compact layout at every width
 * keeps the section about one screen tall. Fictional business; no metrics.
 */

type StageId = "attract" | "convert" | "respond" | "qualify" | "close";

const STAGES: {
  id: StageId;
  verb: string;
  /** Gaps (0–5, see content/journey.ts) this station closes. */
  closes: number[];
  /** What it takes — capabilities, not one service line. */
  craft: string;
  title: string;
  body: string;
  href: string;
  service: string;
}[] = [
  {
    id: "attract",
    verb: "Attract",
    closes: [0],
    craft: "Campaigns · audiences · tracking",
    title: "The right people find you.",
    body: "Meta and Google campaigns aimed at buyers, not browsers.",
    href: "/services/performance-marketing",
    service: "Performance Marketing",
  },
  {
    id: "convert",
    verb: "Convert",
    closes: [1],
    craft: "Website · UX · speed",
    title: "Visitors become enquiries.",
    body: "Fast pages with one clear action — book, call or WhatsApp.",
    href: "/services/websites",
    service: "Websites",
  },
  {
    id: "respond",
    verb: "Respond",
    closes: [2],
    craft: "WhatsApp · AI replies · booking",
    title: "Every enquiry gets an instant reply.",
    body: "WhatsApp and AI replies that answer, offer slots and book — day or night.",
    href: "/services/ai-systems",
    service: "AI Systems",
  },
  {
    id: "qualify",
    verb: "Qualify",
    closes: [3, 4],
    craft: "CRM · integrations · workflows",
    title: "Hot leads reach your team first.",
    body: "Each lead is tagged and logged in your CRM, and follow-ups run on their own.",
    href: "/services/automation",
    service: "Automation",
  },
  {
    id: "close",
    verb: "Close",
    closes: [5],
    craft: "Follow-ups · attribution · reporting",
    title: "Sales feed the next campaign.",
    body: "We track which ad brought each sale — then scale what works and stop what doesn’t.",
    href: "/services/performance-marketing",
    service: "Performance Marketing",
  },
];

/** Number of journey gaps closed once station i is reached. */
const closedAt = (i: number) => Math.max(...STAGES[i].closes) + 1;
const gapLabel = (closes: number[]) =>
  `Closes gap ${closes.map((c) => String(c + 1).padStart(2, "0")).join(" + ")}`;

/** Seconds each station stays on screen while playing. */
const STEP_SECONDS = 4.2;

export function ConversionMachine() {
  return (
    <section
      id="machine"
      aria-labelledby="machine-title"
      className="relative z-10 -mt-6 overflow-hidden rounded-t-[1.75rem] bg-night py-section-tight text-white lg:-mt-10 lg:rounded-t-[3rem] lg:py-24"
    >
      <div
        aria-hidden
        className="grid-paper-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(28,147,255,0.16),transparent)]"
      />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <Eyebrow tone="dark">The connected journey</Eyebrow>
            <TextReveal
              as="h2"
              id="machine-title"
              tone="dark"
              className="mt-5 max-w-[22ch] font-display text-display-md font-semibold"
              text="Close the gaps, and the journey becomes one system."
              muted="Website, replies, records and marketing — built to work together."
            />
          </div>
          <p className="max-w-sm text-support text-white/65 lg:col-span-4 lg:justify-self-end">
            Follow one enquiry through five stations. Each one closes a gap you just recognised.
          </p>
        </div>
        <Player />
      </Container>
    </section>
  );
}

/* --------------------------------- Player --------------------------------- */

function Player() {
  const reduce = useSafeReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.45 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [finished, setFinished] = useState(false);
  const progress = useMotionValue(0);
  const last = STAGES.length - 1;
  /** Stations completed before the current one (all of them once finished). */
  const step = useMotionValue(0);
  useEffect(() => {
    step.set(finished ? STAGES.length : active);
  }, [step, active, finished]);
  /** Whole-journey progress for the top rail: stations done + the current one's share. */
  const overall = useTransform([progress, step], ([p, s]: number[]) =>
    s >= STAGES.length ? 1 : (s + p) / STAGES.length,
  );

  const playing = !reduce && !paused && !finished && !hover && inView;

  // Fill the current station's bar; on completion move on, or finish after the last one.
  useEffect(() => {
    if (!playing) return;
    const controls = animate(progress, 1, {
      duration: STEP_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        if (active < last) {
          progress.set(0);
          setActive((a) => a + 1);
        } else {
          setFinished(true);
        }
      },
    });
    return () => controls.stop();
  }, [playing, active, last, progress]);

  // Reduced motion: no autoplay; the current station simply reads as complete.
  useEffect(() => {
    if (reduce) progress.set(1);
  }, [reduce, progress]);

  const select = useCallback(
    (i: number) => {
      progress.set(reduce ? 1 : 0);
      setActive(i);
      setPaused(true);
      setFinished(false);
    },
    [progress, reduce],
  );

  const toggle = () => {
    if (finished) {
      progress.set(reduce ? 1 : 0);
      setActive(0);
      setFinished(false);
      setPaused(!!reduce);
      return;
    }
    if (reduce) {
      // No autoplay under reduced motion: the control steps forward instead.
      if (active < last) select(active + 1);
      else setFinished(true);
      return;
    }
    setPaused((p) => !p);
  };

  const stage = STAGES[active];
  const closed = finished ? 6 : closedAt(active);
  const controlLabel = finished
    ? "Replay the journey"
    : reduce
      ? "Next station"
      : paused
        ? "Play the journey"
        : "Pause the journey";

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={root}
        // Pause while a mouse rests on the player (touch taps don't count: they never "leave").
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
        className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-10"
      >
        {/* Stations: compact tabs on phones and tablets, a vertical list on desktop */}
        <div className="lg:col-span-5">
          <ol className="grid grid-cols-5 gap-1.5 lg:hidden">
            {STAGES.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-current={i === active ? "step" : undefined}
                  aria-label={`${s.verb}: ${gapLabel(s.closes)}`}
                  className={cn(
                    "w-full rounded-md pb-2 pt-1 text-left transition-colors duration-300",
                    i === active ? "text-white" : "text-white/55",
                  )}
                >
                  <StepBar i={i} active={active} finished={finished} progress={progress} />
                  <span className="mt-2 block font-mono text-[0.625rem] tabular-nums text-white/55">0{i + 1}</span>
                  <span className="block truncate text-[0.8125rem] font-semibold tracking-[-0.01em]">{s.verb}</span>
                </button>
              </li>
            ))}
          </ol>

          <ol className="relative hidden lg:block">
            {STAGES.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id} className="relative">
                  {on ? (
                    <motion.span
                      layoutId="machine-active"
                      aria-hidden
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-0 rounded-xl border border-white/10 bg-white/[0.04]"
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={on ? "step" : undefined}
                    className={cn(
                      "relative w-full rounded-xl px-5 py-4 text-left transition-colors duration-300",
                      on ? "text-white" : "text-white/55 hover:text-white/80",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.75rem] tabular-nums">0{i + 1}</span>
                      <span className="font-display text-[1.5rem] font-semibold tracking-[-0.03em] xl:text-[1.75rem]">
                        {s.verb}
                      </span>
                      <span
                        className={cn(
                          "ml-auto font-mono text-[0.625rem] uppercase tracking-[0.14em]",
                          on || i < active || finished ? "text-signal-bright" : "text-white/55",
                        )}
                      >
                        {gapLabel(s.closes)}
                      </span>
                    </span>
                    <StepBar i={i} active={active} finished={finished} progress={progress} className="mt-3" />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* The machine */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-night-soft shadow-[0_40px_120px_-50px_rgba(11,95,232,0.55)]">
            {/* Whole-journey progress */}
            <motion.span
              aria-hidden
              style={{ scaleX: overall }}
              className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-brand-amber via-brand-orange to-brand-sky"
            />
            <div className="relative border-b border-white/10 px-4 pb-1 pt-4 sm:px-7 sm:pt-5">
              <JourneyLine mode="connect" tone="dark" closed={closed} compact />
            </div>

            <div className="relative grid h-[19.5rem] place-items-center overflow-hidden p-5 sm:h-[21rem] sm:p-8">
              <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 opacity-50" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 28, scale: 0.96, rotateX: 8 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, y: -18, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: EASE_CLEAN }}
                  style={{ transformPerspective: 900 }}
                  className="relative w-full max-w-sm"
                >
                  <StationScreen id={stage.id} />
                </motion.div>
              </AnimatePresence>
              <AnimatePresence>
                {finished ? (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_CLEAN }}
                    className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-signal-bright px-3 py-1 text-[0.6875rem] font-semibold text-night"
                  >
                    <Check size={12} strokeWidth={3} aria-hidden /> All six gaps closed
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-2.5 font-mono text-[0.625rem] text-white/60 sm:px-5">
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-1.5 w-1.5 flex-none rounded-full bg-signal-bright" />
                <span className="truncate">{stage.craft}</span>
              </span>
              <span className="flex-none">Illustration · fictional business</span>
            </div>
          </div>

          {/* The current station, in words */}
          <div className="mt-5 flex items-start justify-between gap-5">
            <div className="min-h-[6.5rem] sm:min-h-[5.5rem]">
              <p className="text-lg font-medium text-white">{stage.title}</p>
              <p className="mt-1 max-w-md text-support text-white/65">{stage.body}</p>
              <Link
                href={stage.href}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-signal-bright hover:text-white"
              >
                {stage.service} <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={controlLabel}
              className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              {finished ? (
                <RotateCcw size={16} aria-hidden />
              ) : paused || reduce ? (
                <Play size={16} aria-hidden />
              ) : (
                <Pause size={16} aria-hidden />
              )}
            </button>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

/** A station's progress: full when done, filling while current, empty ahead. */
function StepBar({
  i,
  active,
  finished,
  progress,
  className,
}: {
  i: number;
  active: number;
  finished: boolean;
  progress: MotionValue<number>;
  className?: string;
}) {
  const done = finished || i < active;
  return (
    <span aria-hidden className={cn("relative block h-[3px] overflow-hidden rounded-full bg-white/10", className)}>
      {i === active && !finished ? (
        <motion.span
          style={{ scaleX: progress }}
          className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-brand-orange to-brand-sky"
        />
      ) : (
        <span
          className={cn(
            "absolute inset-0 origin-left rounded-full bg-signal-bright transition-transform duration-500 ease-clean",
            done ? "scale-x-100" : "scale-x-0",
          )}
        />
      )}
    </span>
  );
}

/* ------------------------------ Station screens ---------------------------- */

function StationScreen({ id }: { id: StageId }) {
  return (
    <div
      aria-hidden
      className="rounded-xl bg-card p-4 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]"
    >
      {id === "attract" ? <AttractScreen /> : null}
      {id === "convert" ? <ConvertScreen /> : null}
      {id === "respond" ? <RespondScreen /> : null}
      {id === "qualify" ? <QualifyScreen /> : null}
      {id === "close" ? <CloseScreen /> : null}
    </div>
  );
}

function ScreenLabel({
  icon: Icon,
  children,
}: {
  icon: typeof Tag;
  children: React.ReactNode;
}) {
  return (
    <p className="mb-3 flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-muted">
      <Icon size={12} />
      {children}
    </p>
  );
}

function AttractScreen() {
  return (
    <>
      <ScreenLabel icon={Megaphone}>Instagram · sponsored</ScreenLabel>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="flex items-center gap-2 px-3 py-2">
          <span className="h-5 w-5 rounded-full bg-[#0E7C86]" />
          <span className="text-[0.6875rem] font-semibold">lakesidedental</span>
          <span className="text-[0.5625rem] text-ink-muted">Sponsored</span>
        </div>
        <div className="relative flex h-28 items-end bg-gradient-to-br from-[#DDF1F2] to-[#BFE3E6] p-3">
          <p className="max-w-[12rem] font-display text-[1.0625rem] font-semibold leading-tight text-[#0B3B40]">
            Toothache? Same-day appointments till 9 pm.
          </p>
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-[0.625rem] text-ink-soft">
            Lakeside Dental · 2 km away
          </span>
          <span className="rounded-md bg-ink px-2 py-1 text-[0.5625rem] font-semibold text-white">
            Book now
          </span>
        </div>
      </div>
    </>
  );
}

function ConvertScreen() {
  return (
    <>
      <ScreenLabel icon={MousePointerClick}>Landing page · mobile</ScreenLabel>
      <p className="font-display text-[1.0625rem] font-semibold leading-tight">
        Gentle dental care, open till 9 pm.
      </p>
      <div className="mt-3 grid gap-2">
        <div className="rounded-md border border-line px-2.5 py-1.5">
          <p className="text-[0.5rem] text-ink-muted">Name</p>
          <p className="text-[0.6875rem]">Riya Mehta</p>
        </div>
        <div className="rounded-md border border-line px-2.5 py-1.5">
          <p className="text-[0.5rem] text-ink-muted">What do you need?</p>
          <p className="text-[0.6875rem]">Toothache since yesterday</p>
        </div>
        <motion.p
          initial={{ scale: 0.96 }}
          animate={{ scale: [0.96, 1.03, 1] }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex items-center justify-center gap-1.5 rounded-md bg-[#167A4A] py-2 text-[0.6875rem] font-semibold text-white"
        >
          <Check size={12} strokeWidth={3} /> Enquiry sent
        </motion.p>
      </div>
    </>
  );
}

function RespondScreen() {
  const msgs = [
    {
      me: false,
      t: "Hi Riya, this is Lakeside Dental. Sorry about the toothache!",
    },
    {
      me: false,
      t: "We have 10:30 am tomorrow or 6 pm today. Which suits you?",
    },
    { me: true, t: "Tomorrow 10:30 please" },
    { me: false, t: "Booked ✓ See you tomorrow at 10:30 am." },
  ];
  return (
    <>
      <ScreenLabel icon={MessageCircle}>WhatsApp · automatic reply</ScreenLabel>
      <div className="grid gap-1.5 rounded-lg bg-[#ECE5DD] p-2.5">
        {msgs.map((m, i) => (
          <motion.p
            key={m.t}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 + i * 0.28 }}
            className={cn(
              "max-w-[85%] rounded-lg px-2.5 py-1.5 text-[0.6875rem] leading-snug shadow-sm",
              m.me ? "ml-auto bg-[#DCF8C6]" : "bg-white",
            )}
          >
            {m.t}
          </motion.p>
        ))}
      </div>
    </>
  );
}

function QualifyScreen() {
  return (
    <>
      <ScreenLabel icon={Tag}>CRM · new lead</ScreenLabel>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[0.875rem] font-semibold">Riya Mehta</p>
          <p className="text-[0.625rem] text-ink-muted">
            Source: Instagram ad → website
          </p>
        </div>
        <span className="rounded-full bg-[#FDECEA] px-2 py-0.5 text-[0.5625rem] font-semibold text-[#A3341F]">
          Urgent
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Appointment", "New patient", "Toothache"].map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.15 }}
            className="rounded-full bg-paper px-2 py-0.5 text-[0.5625rem] font-medium text-ink-soft"
          >
            {t}
          </motion.span>
        ))}
      </div>
      <ul className="mt-3 divide-y divide-line border-y border-line text-[0.625rem]">
        <li className="flex items-center justify-between py-1.5">
          <span>Assigned to front desk</span>
          <Check size={12} className="text-[#167A4A]" />
        </li>
        <li className="flex items-center justify-between py-1.5">
          <span>Reminder · tomorrow 9:00 am</span>
          <span className="text-ink-muted">Scheduled</span>
        </li>
      </ul>
    </>
  );
}

function CloseScreen() {
  return (
    <>
      <ScreenLabel icon={BadgeCheck}>Booked · traced to source</ScreenLabel>
      <p className="flex items-center gap-2 text-[0.875rem] font-semibold">
        <CalendarCheck size={16} className="text-[#167A4A]" /> Riya Mehta ·
        Tomorrow 10:30 am
      </p>
      <p className="mt-1 text-[0.625rem] text-ink-muted">
        Came from: Reel · “Same-day appointments”
      </p>
      <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-muted">
        This week’s calls
      </p>
      <ul className="mt-1.5 divide-y divide-line text-[0.6875rem]">
        {[
          {
            ad: "Reel · Same-day appointments",
            tag: "Scale",
            tone: "bg-[#E6F4EA] text-[#1B6B34]",
          },
          {
            ad: "Carousel · Meet the dentists",
            tag: "Keep",
            tone: "bg-[#E7EFFD] text-[#0B5FE8]",
          },
          {
            ad: "Static · 10% off cleaning",
            tag: "Stop",
            tone: "bg-[#FBE9E7] text-[#A3341F]",
          },
        ].map((d, i) => (
          <motion.li
            key={d.ad}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.15 }}
            className="flex items-center justify-between gap-3 py-1.5"
          >
            <span className="truncate">{d.ad}</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[0.5625rem] font-semibold",
                d.tone,
              )}
            >
              {d.tag}
            </span>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
