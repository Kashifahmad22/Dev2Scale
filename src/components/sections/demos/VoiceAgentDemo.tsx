"use client";

import { useState } from "react";
import { TextLink } from "@/components/ui/Button";
import { FilmPlayer } from "@/components/sections/demos/FilmPlayer";
import {
  callDetails,
  films,
  VOICE_DEMO_LABEL,
  type FilmId,
} from "@/data/voice-demo";
import { cn } from "@/lib/utils";

const ORDER: FilmId[] = ["reel", "call"];

/** The recorded voice agent call: film on one side, what it found out on the other. */
export function VoiceAgentDemo({
  start = "reel",
  link = true,
  priority,
}: {
  /** Film shown first. */
  start?: FilmId;
  /** Link to the page with the full transcript. */
  link?: boolean;
  priority?: boolean;
}) {
  const [id, setId] = useState<FilmId>(start);
  const film = films[id];

  return (
    <div className="overflow-hidden rounded border border-line bg-card text-ink">
      <div className="grid md:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)]">
        <div className="p-4 sm:p-5 md:pr-0">
          <FilmPlayer
            key={id}
            film={film}
            priority={priority}
            className="mx-auto max-w-[20rem]"
          />
        </div>
        <div className="flex min-w-0 flex-col p-4 pt-0 sm:p-5 sm:pt-0 md:p-7">
          <div
            role="group"
            aria-label="Choose a video"
            className="flex flex-wrap gap-2"
          >
            {ORDER.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={f === id}
                onClick={() => setId(f)}
                className={cn(
                  "min-h-11 rounded border px-4 text-sm font-medium transition-colors duration-200",
                  f === id
                    ? "border-ink bg-ink text-obsidian"
                    : "border-strong text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {films[f].tab}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3 className="mt-5 text-display-sm text-ink">{film.title}</h3>
            <p className="text-support mt-2 text-ink-soft">{film.note}</p>
          </div>
          <p className="label mt-6 text-ink-muted">What the agent found out</p>
          <dl className="mt-1.5 grid gap-x-10 border-b border-line lg:grid-cols-2">
            {callDetails.map((d) => (
              <div
                key={d.label}
                className="flex items-baseline justify-between gap-4 border-t border-line py-2"
              >
                <dt className="text-sm text-ink-muted">{d.label}</dt>
                <dd className="text-right text-sm font-medium text-ink">
                  {d.value}
                </dd>
              </div>
            ))}
          </dl>
          {link ? (
            <TextLink
              href="/work/real-estate-voice-agent"
              className="text-support mt-3 min-h-11"
            >
              How it works for real estate
            </TextLink>
          ) : null}
          <p className="mt-auto pt-3 text-xs text-ink-muted">
            {VOICE_DEMO_LABEL}
          </p>
        </div>
      </div>
    </div>
  );
}
