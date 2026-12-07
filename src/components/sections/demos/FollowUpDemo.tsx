"use client";

import { useState } from "react";
import { Check, Minus, UserRound } from "lucide-react";
import { followUpReplyOptions, followUpSteps } from "@/content/demos";
import { DemoFrame } from "@/components/sections/demos/DemoFrame";
import { cn } from "@/lib/utils";

export function FollowUpDemo() {
  const [choice, setChoice] = useState(0);
  const replyDay = followUpReplyOptions[choice].replyDay;

  return (
    <DemoFrame title="Enquiry follow-up sequence" meta="Website or ad lead · no reply yet">
      <fieldset>
        <legend className="text-sm font-medium text-ink">When does the lead reply?</legend>
        <div className="mt-3 inline-flex flex-wrap gap-1 rounded-full border bg-paper p-1">
          {followUpReplyOptions.map((opt, i) => (
            <label
              key={opt.label}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent",
                choice === i ? "bg-ink text-white" : "text-ink-soft hover:text-ink",
              )}
            >
              <input type="radio" name="reply-day" className="sr-only" checked={choice === i} onChange={() => setChoice(i)} />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <ol className="mt-6 space-y-0" aria-live="polite">
        {followUpSteps.map((step, i) => {
          const replied = replyDay !== null && step.day >= replyDay;
          const showReplyBefore = replyDay !== null && step.day === replyDay;
          return (
            <li key={step.when}>
              {showReplyBefore ? (
                <div className="relative flex gap-4 pb-5">
                  <Rail last={false} tone="success" />
                  <span className="relative z-10 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-success text-white">
                    <UserRound size={14} aria-hidden />
                  </span>
                  <div className="rounded-lg border border-success/25 bg-success-soft px-3 py-2">
                    <p className="text-sm font-semibold text-ink">Lead replied on Day {replyDay}</p>
                    <p className="text-[0.8125rem] text-ink-soft">
                      Sequence stopped · assigned to a salesperson with the full history · CRM stage: In conversation
                    </p>
                  </div>
                </div>
              ) : null}
              <div className="relative flex gap-4 pb-5">
                <Rail last={i === followUpSteps.length - 1} tone={replied ? "muted" : "accent"} />
                <span
                  className={cn(
                    "relative z-10 flex h-7 w-7 flex-none items-center justify-center rounded-full border transition-colors",
                    replied ? "border-strong bg-card text-ink-muted" : "border-accent bg-accent text-white",
                  )}
                >
                  {replied ? <Minus size={13} aria-hidden /> : <Check size={13} aria-hidden />}
                </span>
                <div className={cn("min-w-0 transition-opacity", replied && "opacity-45")}>
                  <p className="text-xs font-medium text-ink-muted">
                    {step.when} · {step.channel} · {replied ? "skipped" : "sent"}
                  </p>
                  <p className={cn("text-sm text-ink", replied && "line-through decoration-ink/30")}>{step.message}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </DemoFrame>
  );
}

function Rail({ last, tone }: { last: boolean; tone: "accent" | "muted" | "success" }) {
  if (last) return null;
  return (
    <span
      aria-hidden
      className={cn(
        "absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px",
        tone === "accent" && "bg-accent/40",
        tone === "muted" && "bg-ink/15",
        tone === "success" && "bg-success/40",
      )}
    />
  );
}
