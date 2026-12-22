"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCheck, RotateCcw } from "lucide-react";
import { whatsappScript } from "@/data/demos";
import { DemoButton, DemoFrame, DemoPane } from "@/components/sections/demos/DemoFrame";
import { TranscriptLine } from "@/components/ui/TranscriptLine";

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
      <div className="grid sm:grid-cols-5">
        <div className="flex flex-col sm:col-span-3">
          <div ref={scroller} className="h-[19rem] overflow-y-auto px-4 py-1.5 sm:px-5" aria-live="polite">
            <ol>
              {messages.map((m, i) => (
                <TranscriptLine key={i} who={m.from === "user" ? "You" : "Studio"} lead={m.from === "bot"}>
                  {m.text}
                  {m.from === "user" ? <CheckCheck size={14} aria-hidden className="ml-1.5 inline text-signal" /> : null}
                </TranscriptLine>
              ))}
              {typing ? (
                <TranscriptLine who="Studio" lead>
                  typing…
                </TranscriptLine>
              ) : null}
            </ol>
          </div>
          <div className="mt-auto border-t border-line px-4 py-3 sm:px-5">
            {current && !typing && !outcome ? (
              <div role="group" aria-label={`Reply: ${current.ask}`} className="flex flex-wrap gap-2">
                {current.options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => answer(o.label, o.score)}
                    className="min-h-11 rounded border border-strong px-3 text-sm font-medium text-ink transition-colors hover:border-accent-bright hover:text-signal"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            ) : (
              <p className="flex min-h-11 items-center text-sm text-ink-muted">{outcome ? "Conversation complete." : "…"}</p>
            )}
          </div>
        </div>
        <DemoPane side className="sm:col-span-2">
          <p className="label text-ink-muted">Behind the scenes</p>
          <p className="mt-3 text-xs text-ink-muted">Lead score</p>
          <div className="mt-1 flex items-center gap-2">
            <div className="h-1 flex-1 overflow-hidden bg-ink/10">
              <div className="h-full origin-left bg-signal transition-transform duration-500" style={{ transform: `scaleX(${score / 9})` }} />
            </div>
            <span className="font-mono text-xs text-ink">{score}/9</span>
          </div>
          {outcome ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs text-ink-muted">Routed as</p>
              <p className="mt-1 font-display text-xl font-semibold text-ink">{outcome.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{outcome.action}</p>
              <div className="mt-4">
                <DemoButton variant="secondary" onClick={reset}>
                  <RotateCcw size={15} aria-hidden /> Try other answers
                </DemoButton>
              </div>
            </div>
          ) : (
            <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
              Each answer adds to the score. At the end the lead is routed: hot leads alert the owner, warm leads get a nurture
              sequence, early-stage leads aren’t pushed.
            </p>
          )}
        </DemoPane>
      </div>
    </DemoFrame>
  );
}
