"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { receptionistScript } from "@/data/demos";
import { DemoButton, DemoFrame, DemoPane } from "@/components/sections/demos/DemoFrame";
import { TranscriptLine } from "@/components/ui/TranscriptLine";
import { cn } from "@/lib/utils";

const FIELDS = ["Reason", "Name", "Slot", "Status"];
/** The call opens already in progress so the stage is never empty. */
const OPENING = 2;

export function ReceptionistDemo({ compact = false }: { /** Shorter transcript (homepage). */ compact?: boolean }) {
  const { lines, business, time } = receptionistScript;
  const [shown, setShown] = useState(OPENING);
  const [playing, setPlaying] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const done = shown >= lines.length;

  // Keep the newest line in view, inside the transcript only.
  useEffect(() => {
    list.current?.scrollTo({ top: shown > OPENING ? list.current.scrollHeight : 0, behavior: "smooth" });
  }, [shown]);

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
      <div className="grid sm:grid-cols-5">
        <DemoPane className="!py-1.5 sm:col-span-3">
          <ol ref={list} className={cn("overflow-y-auto", compact ? "h-[13rem] sm:h-[14rem]" : "max-h-[22rem] min-h-[12rem] sm:min-h-[17rem]")} aria-live="polite">
            {lines.slice(0, shown).map((line, i) =>
              line.speaker === "system" ? (
                <TranscriptLine key={i} who="Done" lead>
                  {line.text}
                </TranscriptLine>
              ) : (
                <TranscriptLine key={i} who={line.speaker === "agent" ? "AI agent" : "Caller"} lead={line.speaker === "agent"}>
                  {line.text}
                </TranscriptLine>
              ),
            )}
          </ol>
        </DemoPane>
        <DemoPane side className="sm:col-span-2">
          <p className="flex items-center gap-2 text-sm font-medium text-ink">
            <span aria-hidden className={cn("h-2 w-2 rounded-full", done ? "bg-signal" : "bg-ember-bright")} />
            {done ? "Call complete" : playing ? "Call in progress" : shown <= OPENING ? "Call ready to play" : "Call paused"}
          </p>
          <p className="label mt-4 text-ink-muted">Captured by the agent</p>
          <dl className="mt-1.5 divide-y divide-line">
            {FIELDS.map((f) => (
              <div key={f} className="flex items-baseline justify-between gap-4 py-2 sm:py-2.5">
                <dt className="text-sm text-ink-muted">{f}</dt>
                <dd className={cn("text-right text-sm font-medium", captured.has(f) ? "text-ink" : "text-ink-muted/60")}>{captured.get(f) ?? "—"}</dd>
              </div>
            ))}
          </dl>
        </DemoPane>
      </div>
    </DemoFrame>
  );
}
