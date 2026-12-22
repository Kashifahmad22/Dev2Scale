"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { receptionistScript } from "@/data/demos";
import { DemoButton, DemoFrame } from "@/components/sections/demos/DemoFrame";
import { cn } from "@/lib/utils";

const FIELDS = ["Reason", "Name", "Slot", "Status"];
/** The call opens already in progress so the stage is never empty. */
const OPENING = 2;

export function ReceptionistDemo() {
  const { lines, business, time } = receptionistScript;
  const [shown, setShown] = useState(OPENING);
  const [playing, setPlaying] = useState(false);
  const done = shown >= lines.length;

  useEffect(() => {
    if (!playing) return;
    if (done) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 300 : 1500);
    return () => clearTimeout(id);
  }, [playing, shown, done]);

  const captured = new Map<string, string>();
  lines.slice(0, shown).forEach((l) => l.capture && captured.set(l.capture.field, l.capture.value));

  return (
    <DemoFrame
      title={business}
      meta={`Incoming call · ${time}`}
      footer={
        <div className="flex flex-wrap gap-2">
          {done ? (
            <DemoButton
              onClick={() => {
                setShown(0);
                setPlaying(true);
              }}
              variant="secondary"
            >
              <RotateCcw size={15} aria-hidden /> Replay call
            </DemoButton>
          ) : (
            <>
              <DemoButton onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
                {playing ? "Pause" : shown <= OPENING ? "Play the call" : "Resume"}
              </DemoButton>
              <DemoButton variant="secondary" onClick={() => setShown((n) => Math.min(n + 1, lines.length))}>
                <SkipForward size={15} aria-hidden /> Next line
              </DemoButton>
            </>
          )}
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-5">
        <ol className="max-h-[22rem] min-h-[12rem] sm:min-h-[16rem] space-y-2.5 overflow-y-auto pr-1 sm:col-span-3" aria-live="polite">
          {lines.slice(0, shown).map((line, i) =>
            line.speaker === "system" ? (
              <li key={i} className="rounded-lg border border-success/25 bg-success-soft px-3 py-2 text-xs font-medium text-success">
                {line.text}
              </li>
            ) : (
              <li key={i} className={cn("flex", line.speaker === "agent" ? "justify-start" : "justify-end")}>
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                    line.speaker === "agent" ? "rounded-bl-sm bg-accent-soft text-ink" : "rounded-br-sm bg-paper text-ink",
                  )}
                >
                  <span className="label mb-0.5 block text-xs text-ink-muted">
                    {line.speaker === "agent" ? "AI receptionist" : "Caller"}
                  </span>
                  {line.text}
                </div>
              </li>
            ),
          )}
        </ol>
        <div className="rounded-lg border bg-canvas p-3 sm:col-span-2 sm:p-4">
          <p className="label text-ink-muted">Captured by the agent</p>
          <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 sm:mt-3 sm:block sm:space-y-3">
            {FIELDS.map((f) => (
              <div key={f} className="max-sm:flex max-sm:gap-2 max-sm:items-baseline">
                <dt className="text-xs text-ink-muted">{f}</dt>
                <dd className={cn("text-sm font-medium", captured.has(f) ? "text-ink" : "text-ink-muted/50")}>
                  {captured.get(f) ?? "—"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </DemoFrame>
  );
}
