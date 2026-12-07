import { CalendarCheck, Check, PhoneIncoming } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * AI receptionist illustration for dark surfaces: an after-hours call with
 * a live waveform, the transcript and the details the agent captures.
 * Fictional clinic; decorative — the caller labels it.
 */

const WAVE = [6, 14, 22, 10, 28, 18, 34, 12, 24, 30, 16, 8, 20, 26, 12, 32, 18, 10, 22, 14, 6, 16, 28, 12];

const FIELDS = [
  { k: "Reason", v: "Toothache" },
  { k: "Name", v: "Riya Mehta" },
  { k: "Slot", v: "Tomorrow, 10:30 am" },
];

export function CallConsole({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("overflow-hidden rounded-2xl border border-white/10 bg-night-soft text-white", className)}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="flex items-center gap-2.5 text-[0.75rem] font-medium">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal text-white">
            <PhoneIncoming size={13} />
          </span>
          <span>
            Lakeside Dental · incoming call
            <span className="block font-mono text-[0.5625rem] font-normal uppercase tracking-[0.12em] text-white/55">8:40 pm · after hours</span>
          </span>
        </p>
        <span className="flex items-center gap-1.5 font-mono text-[0.625rem] text-signal-bright">
          <span className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-signal-bright" />
          02:14
        </span>
      </div>

      <div className="flex h-14 items-center justify-center gap-[3px] border-b border-white/10 px-4">
        {WAVE.map((h, i) => (
          <span
            key={i}
            className={cn("w-[3px] rounded-full", i % 5 === 0 ? "bg-signal-bright" : "bg-white/35")}
            style={{ height: `${h}px` }}
          />
        ))}
      </div>

      <div className="grid sm:grid-cols-[1.35fr_1fr]">
        <div className="space-y-2.5 p-4">
          <Bubble who="AI receptionist" agent>
            Good evening, Lakeside Dental. How can I help?
          </Bubble>
          <Bubble who="Caller">I’ve had a toothache since yesterday. Can I come in tomorrow?</Bubble>
          <Bubble who="AI receptionist" agent>
            I have 10:30 am free with Dr. Shah. Shall I book it?
          </Bubble>
          <Bubble who="Caller">Yes, please.</Bubble>
        </div>
        <div className="border-t border-white/10 p-4 sm:border-l sm:border-t-0">
          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-white/55">Captured by the agent</p>
          <dl className="mt-3 space-y-2.5">
            {FIELDS.map((f) => (
              <div key={f.k}>
                <dt className="text-[0.5625rem] text-white/55">{f.k}</dt>
                <dd className="text-[0.75rem] font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-center gap-1.5 rounded-md bg-signal/25 px-2 py-1.5 text-[0.625rem] text-signal-bright">
            <CalendarCheck size={12} />
            Booked
            <Check size={12} className="ml-auto" />
          </p>
          <p className="mt-2 text-[0.5625rem] leading-snug text-white/50">Summary emailed to the front desk</p>
        </div>
      </div>
    </div>
  );
}

function Bubble({ who, agent, children }: { who: string; agent?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("max-w-[90%] rounded-xl px-3 py-2", agent ? "bg-white/[0.08]" : "ml-auto bg-signal/30")}>
      <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-white/55">{who}</p>
      <p className="mt-0.5 text-[0.6875rem] leading-snug text-white/90">{children}</p>
    </div>
  );
}
