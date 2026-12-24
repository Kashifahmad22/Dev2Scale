"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Film } from "@/data/voice-demo";
import { cn } from "@/lib/utils";

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * A 9:16 film on our own server. Nothing but the poster loads until the
 * visitor presses play; then the browser's own controls take over.
 */
export function FilmPlayer({
  film,
  priority,
  className,
}: {
  film: Film;
  /** Poster is above the fold. */ priority?: boolean;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div
      className={cn(
        "relative aspect-[9/16] w-full overflow-hidden rounded border border-line bg-night",
        className,
      )}
    >
      <video
        ref={video}
        src={film.src}
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        aria-label={film.title}
        onPlay={(e) => {
          setStarted(true);
          // One voice at a time.
          document
            .querySelectorAll("video")
            .forEach((v) => v !== e.currentTarget && v.pause());
        }}
        className="absolute inset-0 h-full w-full"
      />
      {started ? null : (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            // A refused play leaves the controls on screen, so there is nothing else to handle.
            video.current?.play().catch(() => undefined);
            video.current?.focus();
          }}
          aria-label={`Play video: ${film.title} ${clock(film.seconds)}, with sound`}
          className="group absolute inset-0"
        >
          <Image
            src={film.poster}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 640px) 320px, 90vw"
            className="object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-night via-night/95 to-transparent p-4 pt-6 text-white">
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white text-obsidian transition-transform duration-300 ease-clean group-hover:scale-105">
              <Play
                size={20}
                className="translate-x-0.5 fill-current"
                aria-hidden
              />
            </span>
            <span className="text-left text-sm font-medium leading-tight">
              Play with sound
              <span className="mt-1 block font-mono text-xs font-normal text-white/75">
                {clock(film.seconds)}
              </span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
