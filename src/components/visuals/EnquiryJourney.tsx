"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useEffect, useRef, useState } from "react";

import { Check, MessageCircle, Phone } from "lucide-react";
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
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-night-soft text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]"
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
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/55">
          One enquiry, end to end
        </p>
        <p className="rounded-full border border-white/15 px-2 py-0.5 text-[0.625rem] text-white/60">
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
                  "block font-mono text-[0.625rem] tracking-[0.12em]",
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
        <div className="relative flex min-h-[22rem] items-center justify-center bg-white/[0.02] p-5 sm:p-6">
          <div
            aria-hidden
            className="grid-paper-dark pointer-events-none absolute inset-0 opacity-50"
          />
          <div
            key={active}
            className="relative w-full animate-fade-up [animation-duration:0.5s]"
          >
            {active === 0 ? <PresenceStage /> : null}
            {active === 1 ? <AutomationStage /> : null}
            {active === 2 ? <ConversionStage /> : null}
            {active === 3 ? <GrowthStage /> : null}
          </div>
        </div>
        <div className="hidden border-l border-white/10 p-5 sm:block">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/55">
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
                    <span className="block font-mono text-[0.625rem] text-white/55">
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
      <p className="border-t border-white/10 px-4 py-2.5 text-[0.6875rem] text-white/55">
        Lakeside Dental Care is a fictional business. Times and steps are
        illustrative.
      </p>
    </div>
  );
}

/* --------------------------------- Stages --------------------------------- */

function PresenceStage() {
  return (
    <div className="mx-auto w-[15.5rem] overflow-hidden rounded-[1.75rem] border-[5px] border-[#1d2645] bg-canvas text-ink shadow-2xl">
      <div className="flex items-center justify-between px-4 pb-2 pt-3">
        <span className="text-[0.625rem] font-semibold tracking-tight">
          Lakeside Dental
        </span>
        <span className="flex gap-1">
          <span className="h-1 w-3 rounded-full bg-ink/30" />
          <span className="h-1 w-3 rounded-full bg-ink/30" />
        </span>
      </div>
      <div className="px-4 pb-3">
        <p className="font-display text-[1.0625rem] font-semibold leading-[1.1] tracking-tight">
          Gentle dental care, open till 9 pm.
        </p>
        <div className="mt-2.5 flex gap-1.5">
          <span className="inline-flex h-6 items-center gap-1 rounded-full bg-accent px-2.5 text-[0.5625rem] font-medium text-white">
            <Phone size={9} aria-hidden /> Call
          </span>
          <span className="inline-flex h-6 items-center gap-1 rounded-full border border-ink/15 px-2.5 text-[0.5625rem] font-medium">
            <MessageCircle size={9} aria-hidden /> WhatsApp
          </span>
        </div>
      </div>
      <div className="mx-3 mb-3 space-y-1.5 rounded-xl border bg-card p-3">
        <p className="text-[0.625rem] font-semibold">Book a visit</p>
        <Field label="Name" value="Riya Mehta" />
        <Field label="What do you need?" value="Toothache since yesterday" />
        <div className="flex h-7 items-center justify-center gap-1 rounded-lg bg-success text-[0.625rem] font-medium text-white">
          <Check size={10} strokeWidth={3} aria-hidden /> Enquiry sent
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-canvas px-2 py-1">
      <p className="text-[0.5rem] text-ink-muted">{label}</p>
      <p className="text-[0.625rem] font-medium">{value}</p>
    </div>
  );
}

function AutomationStage() {
  return (
    <div className="mx-auto w-full max-w-[19rem] overflow-hidden rounded-xl bg-[#efeae2] text-ink shadow-2xl">
      <div className="flex items-center gap-2 bg-signal px-3 py-2.5 text-white">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[0.5625rem] font-semibold">
          LD
        </span>
        <span>
          <span className="block text-[0.6875rem] font-semibold leading-tight">
            Lakeside Dental Care
          </span>
          <span className="block text-[0.5625rem] text-white/75">
            Business account
          </span>
        </span>
      </div>
      <div className="space-y-2 p-3">
        <Bubble side="out" time="8:40 pm">
          Hi Riya, thanks for getting in touch with Lakeside Dental. Sorry to
          hear about the toothache — we have <b>10:30 am</b> or <b>4:15 pm</b>{" "}
          tomorrow. Which suits you?
        </Bubble>
        <Bubble side="in" time="8:52 pm">
          10:30 please 🙏
        </Bubble>
        <Bubble side="out" time="8:52 pm">
          Booked ✓ See you tomorrow at 10:30 am. We’ll send directions in the
          morning.
        </Bubble>
      </div>
    </div>
  );
}

function Bubble({
  side,
  time,
  children,
}: {
  side: "in" | "out";
  time: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("flex", side === "out" ? "justify-start" : "justify-end")}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-lg px-2.5 py-1.5 text-[0.6875rem] leading-snug shadow-sm",
          side === "out"
            ? "rounded-tl-none bg-white"
            : "rounded-tr-none bg-[#d9fdd3]",
        )}
      >
        {children}
        <span className="ml-2 inline-block align-bottom text-[0.5rem] text-ink-muted">
          {time}
        </span>
      </div>
    </div>
  );
}

function ConversionStage() {
  const columns = [
    { name: "New", cards: ["Arjun S. · Braces enquiry"] },
    { name: "Contacted", cards: ["Meera K. · Cleaning"] },
    { name: "Booked", cards: [] as string[] },
  ];
  return (
    <div className="mx-auto w-full max-w-[21rem] rounded-xl bg-card p-3 text-ink shadow-2xl">
      <div className="flex items-center justify-between px-1">
        <p className="text-[0.6875rem] font-semibold">Patient enquiries</p>
        <p className="font-mono text-[0.5625rem] uppercase tracking-wider text-ink-muted">
          CRM · pipeline
        </p>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {columns.map((col, i) => (
          <div key={col.name} className="rounded-lg bg-paper p-1.5">
            <p className="px-1 text-[0.5625rem] font-semibold uppercase tracking-wider text-ink-muted">
              {col.name}
            </p>
            <div className="mt-1.5 space-y-1.5">
              {col.cards.map((c) => (
                <div
                  key={c}
                  className="rounded-md border bg-card px-1.5 py-1.5 text-[0.5625rem] leading-tight text-ink-soft"
                >
                  {c}
                </div>
              ))}
              {i === 2 ? (
                <div className="animate-fade-up rounded-md border-2 border-signal bg-signal-soft px-1.5 py-1.5 [animation-delay:250ms]">
                  <p className="text-[0.625rem] font-semibold leading-tight">
                    Riya Mehta
                  </p>
                  <p className="mt-0.5 text-[0.5rem] leading-tight text-ink-soft">
                    Toothache · Tomorrow 10:30
                  </p>
                  <p className="mt-1 inline-flex rounded bg-signal px-1 text-[0.5rem] font-medium text-white">
                    Website
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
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
    <div className="mx-auto w-full max-w-[21rem] rounded-xl bg-card p-4 text-ink shadow-2xl">
      <div className="flex items-baseline justify-between">
        <p className="text-[0.6875rem] font-semibold">Bookings by source</p>
        <p className="font-mono text-[0.5625rem] uppercase tracking-wider text-ink-muted">
          This month
        </p>
      </div>
      <ul className="mt-3 space-y-2">
        {sources.map((s) => (
          <li key={s.name}>
            <div className="flex justify-between text-[0.5625rem] text-ink-soft">
              <span>{s.name}</span>
              {s.highlight ? (
                <span className="font-medium text-accent">
                  + Riya’s booking
                </span>
              ) : null}
            </div>
            <div className="mt-1 h-2 rounded-full bg-paper">
              <div
                className={cn(
                  "h-2 rounded-full",
                  s.highlight ? "bg-accent" : "bg-ink/25",
                )}
                style={{ width: s.width }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2 border-t pt-3">
        <div>
          <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-success">
            Keep
          </p>
          <p className="text-[0.625rem] leading-tight">Website enquiry form</p>
        </div>
        <div>
          <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-warning">
            Test next
          </p>
          <p className="text-[0.625rem] leading-tight">New Meta ad creative</p>
        </div>
      </div>
    </div>
  );
}
