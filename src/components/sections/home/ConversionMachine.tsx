"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Tag,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/motion/TextReveal";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { EASE_CLEAN } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * The conversion machine: one lead travels Attract → Convert → Respond →
 * Qualify → Close as the visitor scrolls. Desktop pins the section and
 * drives the active station from scroll progress; mobile and reduced
 * motion get a stacked, static version with every station visible.
 * Fictional business; no metrics.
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

/** Scrolls the window to the middle of step `i` of the pinned scene, so a click lands on it. */
function scrollToSceneStep(el: HTMLElement | null, i: number, count: number) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const travel = el.offsetHeight - window.innerHeight;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: top + travel * ((i + 0.5) / count), behavior: reduce ? "auto" : "smooth" });
}

/** Number of journey gaps closed once station i is reached. */
const closedAt = (i: number) => Math.max(...STAGES[i].closes) + 1;
const gapLabel = (closes: number[]) =>
  `Closes gap ${closes.map((c) => String(c + 1).padStart(2, "0")).join(" + ")}`;

export function ConversionMachine() {
  const reduce = useSafeReducedMotion();
  return (
    <section
      id="machine"
      aria-labelledby="machine-title"
      className="relative z-10 -mt-6 rounded-t-[1.75rem] bg-night text-white lg:-mt-10 lg:rounded-t-[3rem]"
    >
      <div
        aria-hidden
        className="grid-paper-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
      />
      <Container className="relative pt-section">
        <Eyebrow tone="dark">The connected journey</Eyebrow>
        <TextReveal
          as="h2"
          id="machine-title"
          tone="dark"
          className="mt-6 max-w-[22ch] font-display text-display-lg font-semibold"
          text="Close the gaps, and the journey becomes one system."
          muted="Website, replies, records and marketing — built to work together."
        />
      </Container>

      {reduce ? (
        <Stacked still />
      ) : (
        <>
          <div className="lg:hidden">
            <Stacked />
          </div>
          <div className="hidden lg:block">
            <Pinned />
          </div>
        </>
      )}
    </section>
  );
}

/* ------------------------------- Pinned (lg) ------------------------------- */

function Pinned() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });
  const rail = useTransform(progress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(
      Math.min(STAGES.length - 1, Math.max(0, Math.floor(p * STAGES.length))),
    );
  });

  return (
    <div ref={ref} className="relative h-[360vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <Container className="w-full">
          <div className="grid grid-cols-12 items-center gap-10">
            {/* Stage list */}
            <ol className="relative col-span-5 pl-8">
              <span
                aria-hidden
                className="absolute bottom-3 left-[0.4375rem] top-3 w-px bg-white/15"
              />
              <motion.span
                aria-hidden
                style={{ scaleY: rail }}
                className="absolute bottom-3 left-[0.4375rem] top-3 w-[2px] -translate-x-[0.5px] origin-top bg-gradient-to-b from-brand-amber via-brand-orange to-brand-sky"
              />
              {STAGES.map((s, i) => {
                const on = i === active;
                const past = i < active;
                return (
                  <li key={s.id} className="relative py-3.5">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -left-8 top-[1.375rem] h-[0.9375rem] w-[0.9375rem] rounded-full border-2 transition-all duration-500",
                        on
                          ? "scale-110 border-signal-bright bg-signal-bright shadow-[0_0_0_6px_rgba(92,208,227,0.15)]"
                          : past
                            ? "border-signal-bright bg-night"
                            : "border-white/25 bg-night",
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => scrollToSceneStep(ref.current, i, STAGES.length)}
                      aria-current={on ? "step" : undefined}
                      className={cn(
                        "flex items-baseline gap-3 rounded-md text-left transition-colors duration-500",
                        on ? "text-white" : "text-white/35 hover:text-white/70",
                      )}
                    >
                      <span className="font-mono text-[0.75rem]">0{i + 1}</span>
                      <span className="font-display text-[1.75rem] font-semibold tracking-[-0.03em] xl:text-[2rem]">
                        {s.verb}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[0.625rem] uppercase tracking-[0.14em]",
                          on ? "text-signal-bright" : "text-white/25",
                        )}
                      >
                        {gapLabel(s.closes)}
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-500 ease-clean",
                        on
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-2 text-lg font-medium text-white">
                          {s.title}
                        </p>
                        <p className="text-support mt-1 max-w-sm text-white/65">
                          {s.body}
                        </p>
                        <Link
                          href={s.href}
                          tabIndex={on ? 0 : -1}
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-signal-bright hover:text-white"
                        >
                          {s.service} <ArrowUpRight size={14} aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Machine */}
            <div className="col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-night-soft">
                {/* Station track */}
                <div className="relative border-b border-white/10 px-7 pb-1 pt-5">
                  <JourneyLine mode="connect" tone="dark" closed={closedAt(active)} denseLabels compact />
                </div>

                {/* Station screen */}
                <div className="relative grid h-[22rem] place-items-center overflow-hidden p-8">
                  <div
                    aria-hidden
                    className="grid-paper-dark pointer-events-none absolute inset-0 opacity-50"
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={STAGES[active].id}
                      initial={{ opacity: 0, y: 24, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -16, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: EASE_CLEAN }}
                      className="relative w-full max-w-sm"
                    >
                      <StationScreen id={STAGES[active].id} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[0.625rem] text-white/60">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-bright" />
                    {STAGES[active].craft}
                  </span>
                  <span>Illustration · fictional business</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-6 text-sm">
                <p className="text-white/45">
                  Keep scrolling — or pick a stage — to follow one lead as each gap closes.
                </p>
                <a
                  href="#services"
                  className="group inline-flex flex-none items-center gap-1.5 rounded-full font-medium text-white/60 transition-colors hover:text-white"
                >
                  Skip ahead
                  <ArrowDown size={14} aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

/* ------------------------- Stacked (mobile / reduced) ---------------------- */

/** `still`: reduced motion — items render visible, no scroll-triggered entrance. */
function Stacked({ still = false }: { still?: boolean }) {
  return (
    <Container className="relative pb-section pt-12">
      <ol className="relative grid gap-10 border-l border-white/15 pl-6 sm:pl-8">
        {STAGES.map((s, i) => (
          <motion.li
            key={s.id}
            initial={still ? false : { opacity: 0, y: 24 }}
            whileInView={still ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_CLEAN }}
            className="relative"
          >
            <span
              aria-hidden
              className="absolute -left-[calc(1.5rem+0.4375rem)] top-2 h-3.5 w-3.5 rounded-full border-2 border-signal-bright bg-night sm:-left-[calc(2rem+0.4375rem)]"
            />
            <p className="flex items-baseline gap-3">
              <span className="font-mono text-[0.75rem] text-white/45">
                0{i + 1}
              </span>
              <span className="font-display text-[1.75rem] font-semibold tracking-[-0.03em]">
                {s.verb}
              </span>
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-signal-bright">
                {gapLabel(s.closes)}
              </span>
            </p>
            <p className="mt-2 text-lg font-medium">{s.title}</p>
            <p className="text-support mt-1 text-white/65">{s.body}</p>
            <div className="mt-5 max-w-sm">
              <StationScreen id={s.id} />
            </div>
            <Link
              href={s.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-signal-bright hover:text-white"
            >
              {s.service} <ArrowUpRight size={14} aria-hidden />
            </Link>
          </motion.li>
        ))}
      </ol>
      <p className="mt-8 font-mono text-[0.625rem] text-white/45">
        Illustration · fictional business
      </p>
    </Container>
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
