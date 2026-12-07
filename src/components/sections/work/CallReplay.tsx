"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CircleDashed, PhoneIncoming, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import type { CallMoment } from "@/content/work";
import { EASE_CLEAN } from "@/lib/animations";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Replays a real (test) call moment by moment: the conversation on the left,
 * the call record filling in on the right, the next action at the end.
 * Visitor-driven — nothing auto-advances. Reduced motion: lines appear at
 * once. Lines come from content/work.ts and are quoted, never written here.
 */
export function CallReplay({
  moments,
  nextActions,
  compact = false,
}: {
  moments: CallMoment[];
  nextActions: { label: string; detail: string }[];
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const reduce = useSafeReducedMotion();
  const baseId = useId();
  const moment = moments[active];
  const done = active === moments.length - 1;
  const fields = moments.slice(0, active + 1).flatMap((m, mi) => m.captured.map((c) => ({ ...c, fresh: mi === active })));

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = moments.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1532] text-white shadow-soft">
      {/* Call header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-signal-bright/15 text-signal-bright">
            <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-signal-bright/20 motion-reduce:animate-none" />
            <PhoneIncoming size={17} aria-hidden />
          </span>
          <div>
            <p className="text-sm font-semibold">Incoming call · clinic front desk</p>
            <p className="text-xs text-white/55">AI receptionist answering — recorded test call</p>
          </div>
        </div>
        <span className="rounded-full border border-dashed border-white/25 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/60">
          Prototype · not a client deployment
        </span>
      </div>

      {/* Moments */}
      <div role="tablist" aria-label="Moments in the call" className="grid grid-cols-2 border-b border-white/10 sm:grid-cols-4">
        {moments.map((m, i) => (
          <button
            key={m.id}
            id={`${baseId}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "relative px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal-bright sm:px-5",
              i === active ? "bg-white/[0.06]" : "hover:bg-white/[0.03]",
              i % 2 === 1 && "border-l border-white/10",
              i >= 2 && "border-t border-white/10 sm:border-t-0",
              i === 2 && "sm:border-l",
            )}
          >
            <span className={cn("block font-mono text-[0.625rem] uppercase tracking-[0.14em]", i <= active ? "text-signal-bright" : "text-white/55")}>
              {m.step}
            </span>
            <span className={cn("mt-1 block text-[0.8125rem] leading-snug", i === active ? "text-white" : "text-white/60")}>{m.title}</span>
            <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-0.5", i === active ? "bg-signal-bright" : "bg-transparent")} />
          </button>
        ))}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="grid lg:grid-cols-12">
        {/* Conversation */}
        <div className={cn("border-white/10 px-5 py-6 sm:px-6 lg:col-span-7 lg:border-r", compact ? "min-h-[20rem]" : "min-h-[26rem]")}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.ol
              key={moment.id}
              className="space-y-3"
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.45 } } }}
            >
              {moment.lines.map((line, i) => (
                <motion.li
                  key={i}
                  variants={{
                    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.4, ease: EASE_CLEAN } },
                  }}
                  className={cn("flex flex-col", line.speaker === "caller" ? "items-end" : "items-start")}
                >
                  <span className="mb-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/55">
                    {line.speaker === "caller" ? "Caller" : "AI receptionist"}
                  </span>
                  <span
                    className={cn(
                      "max-w-[34rem] rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-relaxed",
                      line.speaker === "caller" ? "rounded-br-md bg-signal text-white" : "rounded-bl-md bg-white/[0.07] text-white/90",
                    )}
                  >
                    {line.text}
                  </span>
                </motion.li>
              ))}
            </motion.ol>
          </AnimatePresence>
          <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/65">
            <span className="font-semibold text-white">Why it matters: </span>
            {moment.insight}
          </p>
        </div>

        {/* Call record */}
        <div className="flex flex-col border-t border-white/10 px-5 py-6 sm:px-6 lg:col-span-5 lg:border-t-0">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/55">Call record</p>
          <dl className="mt-3 divide-y divide-white/10">
            {fields.map((f) => (
              <div key={f.label} className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-sm text-white/55">{f.label}</dt>
                <dd className={cn("flex items-center gap-1.5 text-right text-sm", f.fresh ? "text-white" : "text-white/75")}>
                  {f.value}
                  {f.confirmed ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-signal-bright/15 px-2 py-0.5 text-[0.6875rem] text-signal-bright">
                      <Check size={11} aria-hidden /> read back
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-white/55">Personal details are hidden in this demonstration.</p>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/55">Next action</p>
            {done ? (
              <ul className="mt-3 space-y-3">
                {nextActions.map((a) => (
                  <li key={a.label} className="flex gap-3">
                    <Check size={16} aria-hidden className="mt-0.5 flex-none text-signal-bright" />
                    <span>
                      <span className="block text-sm text-white">{a.label}</span>
                      <span className="block text-xs leading-relaxed text-white/50">{a.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 flex items-center gap-2 text-sm text-white/55">
                <CircleDashed size={15} aria-hidden className="text-white/55" />
                Call in progress — nothing is sent until the details are confirmed.
              </p>
            )}
          </div>

          <div className="mt-auto flex items-center gap-3 pt-6">
            {done ? (
              <button
                type="button"
                onClick={() => setActive(0)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-bright"
              >
                <RotateCcw size={14} aria-hidden /> Replay the call
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActive((a) => Math.min(a + 1, moments.length - 1))}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-bright"
              >
                Next moment <ArrowRight size={14} aria-hidden />
              </button>
            )}
            <span className="font-mono text-[0.6875rem] text-white/55" aria-live="polite">
              {active + 1} / {moments.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
