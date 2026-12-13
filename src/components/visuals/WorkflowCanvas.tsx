"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useEffect, useState } from "react";

import {
  Bell,
  Bot,
  Check,
  Clock,
  Database,
  FileInput,
  MessageCircle,
  Repeat,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A workflow canvas (n8n-style) that "executes": nodes light up in order
 * from trigger to follow-up, then the run restarts. Static, fully-complete
 * state under reduced motion. Illustration only — nothing is connected.
 */

type NodeDef = {
  step: number;
  icon: typeof Bell;
  app: string;
  title: string;
  detail: string;
};

const TRIGGER: NodeDef = {
  step: 1,
  icon: FileInput,
  app: "Trigger",
  title: "Website form",
  detail: "New enquiry received",
};
const CLASSIFY: NodeDef = {
  step: 2,
  icon: Bot,
  app: "AI step",
  title: "Classify request",
  detail: "Appointment · urgent",
};
const ACTIONS: NodeDef[] = [
  {
    step: 3,
    icon: MessageCircle,
    app: "WhatsApp",
    title: "Send reply",
    detail: "Slots offered in seconds",
  },
  {
    step: 3,
    icon: Database,
    app: "CRM",
    title: "Create lead",
    detail: "Source: website",
  },
  {
    step: 3,
    icon: Bell,
    app: "Email",
    title: "Alert desk",
    detail: "Summary attached",
  },
];
const WAIT: NodeDef = {
  step: 4,
  icon: Clock,
  app: "Wait",
  title: "Wait 2 days",
  detail: "Stops if they reply",
};
const FOLLOW: NodeDef = {
  step: 5,
  icon: Repeat,
  app: "Follow-up",
  title: "Send reminder",
  detail: "Then a person takes over",
};

const LAST = 5;

const LOG = [
  { t: "+0s", text: "Form submitted on the website — Riya M., toothache" },
  { t: "+2s", text: "Classified as appointment request, marked urgent" },
  { t: "+4s", text: "WhatsApp reply sent · lead created · front desk emailed" },
  { t: "+2d", text: "No reply detected on the thread" },
  { t: "+2d", text: "Reminder sent, then assigned to a team member" },
];

export function WorkflowCanvas({ className }: { className?: string }) {
  const reduce = useSafeReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStep(LAST);
      return;
    }
    const id = setTimeout(
      () => setStep((s) => (s >= LAST + 1 ? 0 : s + 1)),
      step === 0 ? 700 : step > LAST ? 2600 : 1100,
    );
    return () => clearTimeout(id);
  }, [step, reduce]);

  const state = (n: number) =>
    step > n || (step >= LAST && n === LAST)
      ? "done"
      : step === n
        ? "running"
        : "idle";
  const running = step > 0 && step <= LAST;

  return (
    <div
      role="img"
      aria-label="Illustration: a workflow runs when a website enquiry arrives — an AI step classifies it, a WhatsApp reply is sent, a CRM lead is created and the front desk is alerted, then a follow-up is sent if there is no reply in two days."
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-night-soft text-white",
        className,
      )}
    >
      <div aria-hidden>
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <p className="flex items-center gap-2 text-[0.75rem] font-medium">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                running ? "animate-soft-pulse bg-signal-bright" : "bg-white/30",
              )}
            />
            New enquiry → reply, record, follow up
          </p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-white/55">
            {running ? "Running" : step > LAST ? "Completed" : "Waiting"}
          </p>
        </div>

        <div className="relative p-4 sm:p-6">
          <div className="grid-paper-dark pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative grid gap-2">
            <div className="grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <Node def={TRIGGER} state={state(1)} />
              <HConnector active={step >= 2} />
              <Node def={CLASSIFY} state={state(2)} />
            </div>
            <VConnector active={step >= 3} />
            <div className="grid gap-2 sm:grid-cols-3">
              {ACTIONS.map((a) => (
                <Node key={a.title} def={a} state={state(3)} compact />
              ))}
            </div>
            <VConnector active={step >= 4} />
            <div className="grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <Node def={WAIT} state={state(4)} />
              <HConnector active={step >= 5} />
              <Node def={FOLLOW} state={state(5)} />
            </div>
          </div>
        </div>

        <ol className="grid gap-1.5 border-t border-white/10 px-4 py-4 font-mono text-[0.6875rem] sm:px-6">
          {LOG.map((l, i) => (
            <li
              key={l.text}
              aria-hidden={step > i ? undefined : true}
              className={cn(
                "flex gap-4 transition-all duration-500 ease-clean",
                step > i
                  ? "translate-y-0 opacity-100"
                  : "translate-y-1 opacity-0",
              )}
            >
              <span className="w-8 flex-none text-signal-bright">{l.t}</span>
              <span className="text-white/75">{l.text}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[0.625rem] text-white/55">
          <span>
            Execution log · {Math.min(step, LAST)} / {LAST} steps
          </span>
          <span>Illustration · built on tools you own (e.g. n8n)</span>
        </div>
      </div>
    </div>
  );
}

function Node({
  def,
  state,
  compact,
}: {
  def: NodeDef;
  state: "idle" | "running" | "done";
  compact?: boolean;
}) {
  const Icon = def.icon;
  return (
    <div
      className={cn(
        "relative flex min-w-0 items-center gap-2.5 rounded-xl border transition-all duration-500 ease-clean",
        compact ? "px-2.5 py-2" : "px-3 py-2.5",
        state === "idle" && "border-white/10 bg-white/[0.03]",
        state === "running" &&
          "border-signal-bright bg-signal/20 shadow-[0_0_0_4px_rgba(92,208,227,0.12)]",
        state === "done" && "border-white/20 bg-white/[0.06]",
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 flex-none items-center justify-center rounded-lg lg:h-8 lg:w-8",
          state === "idle"
            ? "bg-white/10 text-white/60"
            : "bg-signal text-white",
        )}
      >
        <Icon size={14} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-white/55">
          {def.app}
        </span>
        <span className="block truncate text-[0.75rem] font-medium lg:text-[0.8125rem]">
          {def.title}
        </span>
        {!compact ? (
          <span className="block truncate text-[0.625rem] text-white/55">
            {def.detail}
          </span>
        ) : null}
      </span>
      <span
        className={cn(
          "flex h-4 w-4 flex-none items-center justify-center rounded-full transition-all duration-300",
          state === "done"
            ? "scale-100 bg-signal-bright text-night"
            : "scale-0",
        )}
      >
        <Check size={10} strokeWidth={3} />
      </span>
    </div>
  );
}

function HConnector({ active }: { active: boolean }) {
  return (
    <span className="mx-auto flex h-3 w-px items-center sm:h-px sm:w-8">
      <span
        className={cn(
          "block h-full w-full transition-colors duration-500",
          active ? "bg-signal-bright" : "bg-white/15",
        )}
      />
    </span>
  );
}

function VConnector({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "mx-auto block h-4 w-px transition-colors duration-500",
        active ? "bg-signal-bright" : "bg-white/15",
      )}
    />
  );
}
