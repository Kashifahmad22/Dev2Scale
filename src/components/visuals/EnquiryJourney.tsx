"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useEffect, useRef, useState } from "react";

import { Check } from "lucide-react";
import { TranscriptLine } from "@/components/ui/TranscriptLine";
import { cn } from "@/lib/utils";

/**
 * Hero console: one (fictional) enquiry followed through four stages —
 * Presence → Automation → Conversion → Growth. Auto-advances, pauses on
 * hover/focus, and is fully clickable. Under reduced motion it never
 * auto-advances. Illustration only: fictional business, no real data.
 */

const STAGES = [
  { id: "presence", index: "01", label: "Presence", pillar: "Build" },
  { id: "automation", index: "02", label: "Automation", pillar: "Automate" },
  { id: "conversion", index: "03", label: "Conversion", pillar: "Automate" },
  { id: "growth", index: "04", label: "Growth", pillar: "Grow" },
] as const;

const LOG: { stage: number; time: string; text: string }[] = [
  {
    stage: 0,
    time: "8:40 pm",
    text: "Enquiry sent from the website on mobile",
  },
  { stage: 1, time: "8:40 pm", text: "WhatsApp reply sent automatically" },
  { stage: 1, time: "8:40 pm", text: "Lead created in the CRM" },
  { stage: 2, time: "8:52 pm", text: "Slot chosen — booked for 10:30 am" },
  { stage: 2, time: "8:52 pm", text: "Reminder scheduled for the morning" },
  { stage: 3, time: "Month end", text: "Booking counted under “Website”" },
];

const DURATION = 4200;

export function EnquiryJourney() {
  const reduce = useSafeReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => {
      setActive((a) => (a + 1) % STAGES.length);
      setCycle((c) => c + 1);
    }, DURATION);
    return () => clearTimeout(id);
  }, [active, paused, reduce, cycle]);

  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (i + delta + STAGES.length) % STAGES.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      className="theme-dark relative overflow-hidden rounded border border-line bg-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
          One enquiry, end to end
        </p>
        <p className="text-xs text-white/60">
          Illustration
        </p>
      </div>

      {/* Stage tabs */}
      <div
        role="tablist"
        aria-label="Stages of an enquiry"
        className="grid grid-cols-4 border-b border-white/10"
      >
        {STAGES.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`journey-tab-${s.id}`}
              aria-selected={on}
              aria-controls="journey-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "relative px-2 py-3 text-left transition-colors sm:px-4",
                i > 0 && "border-l border-white/10",
                on ? "bg-white/[0.04]" : "hover:bg-white/[0.02]",
              )}
            >
              <span
                className={cn(
                  "block font-mono text-xs tracking-[0.12em]",
                  on ? "text-signal-bright" : "text-white/55",
                )}
              >
                {s.index}
              </span>
              <span
                className={cn(
                  "mt-0.5 block text-[0.8125rem] font-medium sm:text-sm",
                  on ? "text-white" : "text-white/55",
                )}
              >
                {s.label}
              </span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]"
              >
                {on ? (
                  <span
                    key={cycle}
                    className={cn(
                      "absolute inset-0 origin-left bg-signal-bright",
                      !reduce && !paused ? "animate-progress" : "scale-x-100",
                    )}
                    style={{
                      ["--progress-duration" as string]: `${DURATION}ms`,
                    }}
                  />
                ) : i < active ? (
                  <span className="absolute inset-0 bg-white/25" />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage panel */}
      <div
        id="journey-panel"
        role="tabpanel"
        aria-labelledby={`journey-tab-${STAGES[active].id}`}
        className="grid gap-0 sm:grid-cols-[1.25fr_1fr]"
      >
        <div className="min-h-[22rem] p-5 sm:p-6">
          <div
            key={active}
            className="animate-fade-up [animation-duration:0.5s]"
          >
            {active === 0 ? <PresenceStage /> : null}
            {active === 1 ? <AutomationStage /> : null}
            {active === 2 ? <ConversionStage /> : null}
            {active === 3 ? <GrowthStage /> : null}
          </div>
        </div>
        <div className="hidden border-l border-white/10 p-5 sm:block">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
            What happened
          </p>
          <ol className="mt-4 space-y-3.5">
            {LOG.map((entry, i) => {
              const done = entry.stage <= active;
              const current = entry.stage === active;
              return (
                <li
                  key={i}
                  aria-hidden={done ? undefined : true}
                  className={cn(
                    "flex gap-3 transition-opacity duration-500",
                    done ? "opacity-100" : "opacity-0",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full",
                      done
                        ? current
                          ? "bg-signal-bright text-night"
                          : "bg-white/20 text-white"
                        : "border border-white/20",
                    )}
                  >
                    {done ? (
                      <Check size={10} strokeWidth={3} aria-hidden />
                    ) : null}
                  </span>
                  <span>
                    <span className="block font-mono text-xs text-white/55">
                      {entry.time}
                    </span>
                    <span
                      className={cn(
                        "block text-[0.8125rem] leading-snug",
                        current ? "text-white" : "text-white/70",
                      )}
                    >
                      {entry.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-2.5 text-xs text-white/55">
        Lakeside Dental Care is a fictional business. Times and steps are
        illustrative.
      </p>
    </div>
  );
}

/* --------------------------------- Stages --------------------------------- */

/** Every stage is the same flat pane: a title row, then hairline rows. */
function Stage({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-baseline justify-between gap-3 border-b border-line pb-3 text-sm font-semibold text-ink">
        {title} <span className="text-xs font-normal text-ink-muted">{note}</span>
      </p>
      {children}
    </div>
  );
}

function PresenceStage() {
  const fields = [
    ["Name", "Riya Mehta"],
    ["What do you need?", "Toothache since yesterday"],
  ];
  return (
    <Stage title="Lakeside Dental" note="Website, on a phone">
      <p className="pt-4 text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink">Gentle dental care, open till 9 pm.</p>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        {fields.map(([label, value]) => (
          <div key={label} className="py-2.5">
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="text-sm font-medium text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 inline-flex h-9 items-center gap-2 rounded bg-accent px-4 text-sm font-medium text-white">
        <Check size={14} strokeWidth={3} aria-hidden /> Enquiry sent
      </p>
    </Stage>
  );
}

function AutomationStage() {
  return (
    <Stage title="WhatsApp" note="Answered automatically">
      <ol>
        <TranscriptLine who="Clinic" lead>
          Hi Riya, sorry to hear about the toothache. We have <b>10:30 am</b> or <b>4:15 pm</b> tomorrow. Which suits you?
        </TranscriptLine>
        <TranscriptLine who="Riya">10:30 please 🙏</TranscriptLine>
        <TranscriptLine who="Clinic" lead>
          Booked ✓ See you tomorrow at 10:30 am. We’ll send directions in the morning.
        </TranscriptLine>
      </ol>
    </Stage>
  );
}

function ConversionStage() {
  const columns = [
    { name: "New", card: "Arjun S.", detail: "Braces enquiry" },
    { name: "Contacted", card: "Meera K.", detail: "Cleaning" },
    { name: "Booked", card: "Riya Mehta", detail: "Tomorrow, 10:30 am" },
  ];
  return (
    <Stage title="Patient enquiries" note="Customer list">
      <ul className="divide-y divide-line">
        {columns.map((c, i) => (
          <li key={c.name} className="relative grid grid-cols-[5.5rem_1fr] items-baseline gap-3 py-4">
            <span className={cn("text-xs font-medium", i === 2 ? "text-ember" : "text-ink-muted")}>{c.name}</span>
            <span>
              <span className={cn("block text-sm font-semibold", i === 2 ? "text-ink" : "text-ink-soft")}>{c.card}</span>
              <span className="block text-xs text-ink-muted">
                {c.detail}
                {i === 2 ? " · came from the website" : ""}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

function GrowthStage() {
  const sources = [
    { name: "Website form", width: "92%", highlight: true },
    { name: "WhatsApp", width: "70%" },
    { name: "Meta lead ads", width: "54%" },
    { name: "Phone calls", width: "36%" },
  ];
  return (
    <Stage title="Bookings by source" note="This month">
      <ul className="mt-4 space-y-3">
        {sources.map((s) => (
          <li key={s.name}>
            <div className="flex justify-between text-xs text-ink-soft">
              <span>{s.name}</span>
              {s.highlight ? <span className="font-medium text-signal">+ Riya’s booking</span> : null}
            </div>
            <div className="mt-1.5 h-1.5 bg-ink/10">
              <div className={cn("h-full", s.highlight ? "bg-accent-bright" : "bg-ink/30")} style={{ width: s.width }} />
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-5 grid grid-cols-2 divide-x divide-line border-t border-line text-xs">
        <div className="pt-3">
          <dt className="font-semibold text-signal">Keep</dt>
          <dd className="text-ink-soft">Website enquiry form</dd>
        </div>
        <div className="pl-4 pt-3">
          <dt className="font-semibold text-ember">Test next</dt>
          <dd className="text-ink-soft">New Meta ad creative</dd>
        </div>
      </dl>
    </Stage>
  );
}
