import { CalendarCheck, Check, PhoneIncoming } from "lucide-react";
import { TranscriptLine } from "@/components/ui/TranscriptLine";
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
    <div aria-hidden className={cn("theme-dark overflow-hidden rounded border border-line bg-card", className)}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="flex items-center gap-2.5 text-xs font-medium">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal text-white">
            <PhoneIncoming size={13} />
          </span>
          <span>
            Lakeside Dental · incoming call
            <span className="block font-mono text-xs font-normal uppercase tracking-[0.12em] text-white/55">8:40 pm · after hours</span>
          </span>
        </p>
        <span className="flex items-center gap-1.5 font-mono text-xs text-signal-bright">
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
        <ol className="px-4 py-1.5 sm:px-5">
          <TranscriptLine who="AI agent" lead>
            Good evening, Lakeside Dental. How can I help?
          </TranscriptLine>
          <TranscriptLine who="Caller">I’ve had a toothache since yesterday. Can I come in tomorrow?</TranscriptLine>
          <TranscriptLine who="AI agent" lead>
            I have 10:30 am free with Dr. Shah. Shall I book it?
          </TranscriptLine>
          <TranscriptLine who="Caller">Yes, please.</TranscriptLine>
        </ol>
        <div className="border-t border-white/10 p-4 sm:border-l sm:border-t-0">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/55">Captured by the agent</p>
          <dl className="mt-3 space-y-2.5">
            {FIELDS.map((f) => (
              <div key={f.k}>
                <dt className="text-xs text-white/55">{f.k}</dt>
                <dd className="text-xs font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 text-xs text-signal-bright">
            <CalendarCheck size={12} />
            Booked
            <Check size={12} className="ml-auto" />
          </p>
          <p className="mt-2 text-xs leading-snug text-white/50">Summary emailed to the front desk</p>
        </div>
      </div>
    </div>
  );
}
