"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, MessageCircle, RotateCcw, X } from "lucide-react";
import { crmDemo } from "@/data/demos";
import { DemoButton, DemoFrame } from "@/components/sections/demos/DemoFrame";
import { cn } from "@/lib/utils";

type Phase = "form" | "running" | "done" | "invalid";

export function CrmDemo() {
  const [values, setValues] = useState(crmDemo.defaults);
  const [phase, setPhase] = useState<Phase>("form");
  const [progress, setProgress] = useState(0);
  const [submitted, setSubmitted] = useState(crmDemo.defaults);

  useEffect(() => {
    if (phase !== "running") return;
    if (progress >= crmDemo.pipeline.length) {
      setPhase("done");
      return;
    }
    const id = setTimeout(() => setProgress((p) => p + 1), 650);
    return () => clearTimeout(id);
  }, [phase, progress]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(values);
    setProgress(0);
    setPhase(values.name.trim().length < 2 || values.message.trim().length < 3 ? "invalid" : "running");
  }

  function reset() {
    setPhase("form");
    setProgress(0);
  }

  const first = submitted.name.trim().split(" ")[0] || "there";

  return (
    <DemoFrame title={crmDemo.business} meta="Website enquiry form → CRM">
      <div className="grid gap-5 sm:grid-cols-2">
        <form onSubmit={submit} className="space-y-3" aria-label="Sample enquiry form">
          {(
            [
              ["name", "Name"],
              ["phone", "Phone"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block">
              <span className="mb-1 block text-xs font-medium text-ink-soft">{label}</span>
              <input
                value={values[key]}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                disabled={phase === "running"}
                className="field h-10 text-sm"
              />
            </label>
          ))}
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink-soft">Interested in</span>
            <select
              value={values.interest}
              onChange={(e) => setValues({ ...values, interest: e.target.value })}
              disabled={phase === "running"}
              className="field h-10 text-sm"
            >
              {crmDemo.interests.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink-soft">Message</span>
            <textarea
              value={values.message}
              onChange={(e) => setValues({ ...values, message: e.target.value })}
              disabled={phase === "running"}
              rows={2}
              className="field py-2 text-sm"
            />
          </label>
          <div className="flex gap-2 pt-1">
            <DemoButton type="submit" disabled={phase === "running"}>
              {phase === "running" ? <Loader2 size={15} className="animate-spin" aria-hidden /> : null}
              Submit sample enquiry
            </DemoButton>
            {phase === "done" || phase === "invalid" ? (
              <DemoButton variant="secondary" onClick={reset}>
                <RotateCcw size={15} aria-hidden />
                <span className="sr-only">Reset</span>
              </DemoButton>
            ) : null}
          </div>
        </form>

        <div aria-live="polite">
          <p className="label text-ink-muted">What happens next</p>
          <ol className="mt-3 space-y-2">
            {crmDemo.pipeline.map((step, i) => {
              const failed = phase === "invalid" && i === 0;
              const ok = !failed && (phase === "done" || (phase === "running" && i < progress));
              const active = phase === "running" && i === progress;
              return (
                <li
                  key={step.id}
                  className={cn(
                    "flex gap-3 rounded-lg border px-3 py-2 transition-colors duration-300",
                    ok && "border-signal/30 bg-signal-soft/60",
                    failed && "border-danger/30 bg-danger-soft",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full",
                      ok ? "bg-signal text-white" : failed ? "bg-danger text-obsidian" : "bg-ink/10 text-ink-muted",
                    )}
                  >
                    {ok ? <Check size={12} aria-hidden /> : failed ? <X size={12} aria-hidden /> : active ? <Loader2 size={12} className="animate-spin" aria-hidden /> : null}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{failed ? "Validation failed" : step.label}</span>
                    <span className="block text-xs leading-relaxed text-ink-muted">
                      {failed ? "Name and message are required — the lead is not created and the visitor sees the error." : step.detail}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          {phase === "done" ? (
            <div className="mt-4 space-y-3">
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full min-w-[18rem] text-left text-xs">
                  <caption className="sr-only">CRM record created</caption>
                  <thead className="bg-paper text-ink-muted">
                    <tr>
                      <th className="px-3 py-2 font-medium">Contact</th>
                      <th className="px-3 py-2 font-medium">Interest</th>
                      <th className="px-3 py-2 font-medium">Stage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-3 py-2 text-ink">{submitted.name}</td>
                      <td className="px-3 py-2 text-ink-soft">{submitted.interest}</td>
                      <td className="px-3 py-2">
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-accent">New</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="theme-light flex gap-2.5 rounded-lg bg-[#EFEAE2] p-3">
                <MessageCircle size={16} className="mt-0.5 flex-none text-[#0B6B3A]" aria-hidden />
                <p className="text-xs leading-relaxed text-ink">
                  <span className="font-semibold">To customer:</span> Hi {first}, thanks for your enquiry about the{" "}
                  {submitted.interest.toLowerCase()}. Our next demo class timings are on the way.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </DemoFrame>
  );
}
