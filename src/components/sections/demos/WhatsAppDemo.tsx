"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCheck, RotateCcw } from "lucide-react";
import { whatsappScript } from "@/content/demos";
import { DemoButton, DemoFrame } from "@/components/sections/demos/DemoFrame";
import { cn } from "@/lib/utils";

interface Msg {
  from: "bot" | "user";
  text: string;
}

type Outcome = (typeof whatsappScript.outcomes)[keyof typeof whatsappScript.outcomes];

export function WhatsAppDemo() {
  const { questions, opening, outcomes, business } = whatsappScript;
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: opening },
    { from: "bot", text: questions[0].ask },
  ]);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [typing, setTyping] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function answer(label: string, value: number) {
    const total = score + value;
    setScore(total);
    setMessages((m) => [...m, { from: "user", text: label }]);
    setTyping(true);
    const next = qIndex + 1;
    setTimeout(() => {
      setTyping(false);
      if (next < questions.length) {
        setMessages((m) => [...m, { from: "bot", text: questions[next].ask }]);
        setQIndex(next);
      } else {
        const result = total >= outcomes.hot.min ? outcomes.hot : total >= outcomes.warm.min ? outcomes.warm : outcomes.cold;
        setMessages((m) => [...m, { from: "bot", text: result.reply }]);
        setOutcome(result);
        setQIndex(next);
      }
    }, 700);
  }

  function reset() {
    setMessages([
      { from: "bot", text: opening },
      { from: "bot", text: questions[0].ask },
    ]);
    setQIndex(0);
    setScore(0);
    setOutcome(null);
    setTyping(false);
  }

  const current = questions[qIndex];

  return (
    <DemoFrame title={business} meta="WhatsApp · you are the customer">
      <div className="grid gap-4 sm:grid-cols-5">
        <div className="overflow-hidden rounded-lg border sm:col-span-3">
          <div ref={scroller} className="h-[19rem] space-y-2 overflow-y-auto bg-[#EFEAE2] p-3" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex", m.from === "user" ? "justify-end" : "justify-start")}>
                <p
                  className={cn(
                    "max-w-[85%] rounded-lg px-3 py-1.5 text-[0.8125rem] leading-relaxed shadow-sm",
                    m.from === "user" ? "rounded-tr-none bg-[#D9FDD3] text-ink" : "rounded-tl-none bg-white text-ink",
                  )}
                >
                  {m.text}
                  {m.from === "user" ? <CheckCheck size={13} aria-hidden className="ml-1 inline text-[#53BDEB]" /> : null}
                </p>
              </div>
            ))}
            {typing ? (
              <p className="w-fit rounded-lg rounded-tl-none bg-white px-3 py-2 text-xs text-ink-muted shadow-sm">typing…</p>
            ) : null}
          </div>
          <div className="border-t bg-card p-3">
            {current && !typing && !outcome ? (
              <div role="group" aria-label={`Reply: ${current.ask}`} className="flex flex-wrap gap-2">
                {current.options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => answer(o.label, o.score)}
                    className="rounded-full border border-[#25D366]/50 bg-[#25D366]/10 px-3 py-1.5 text-[0.8125rem] font-medium text-[#0B6B3A] transition-colors hover:bg-[#25D366]/20"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-ink-muted">{outcome ? "Conversation complete." : "…"}</p>
            )}
          </div>
        </div>
        <div className="rounded-lg border bg-canvas p-4 sm:col-span-2">
          <p className="label text-ink-muted">Behind the scenes</p>
          <p className="mt-3 text-xs text-ink-muted">Lead score</p>
          <div className="mt-1 flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-signal transition-all duration-500" style={{ width: `${(score / 9) * 100}%` }} />
            </div>
            <span className="font-mono text-xs text-ink">{score}/9</span>
          </div>
          {outcome ? (
            <div className="mt-5">
              <p className="text-xs text-ink-muted">Routed as</p>
              <p className="mt-1 font-display text-xl font-semibold text-ink">{outcome.label}</p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">{outcome.action}</p>
              <div className="mt-4">
                <DemoButton variant="secondary" onClick={reset}>
                  <RotateCcw size={15} aria-hidden /> Try other answers
                </DemoButton>
              </div>
            </div>
          ) : (
            <p className="mt-5 text-[0.8125rem] leading-relaxed text-ink-soft">
              Each answer adds to the score. At the end the lead is routed: hot leads alert the owner, warm leads get a nurture
              sequence, early-stage leads aren’t pushed.
            </p>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
