"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Walkthrough } from "@/data/media";
import { cn } from "@/lib/utils";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * Click-to-load Loom player: a poster until the visitor asks, so no
 * third-party script loads with the page. Chapter tags show only when the
 * recording's real chapters are in data/media.ts. Null without a video.
 */
export function VideoWalkthroughFrame({ video, className }: { video: Walkthrough | null; className?: string }) {
  const [start, setStart] = useState<number | null>(null);
  if (!video) return null;
  const { loomId, title, poster, chapters = [] } = video;

  return (
    <figure className={className}>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-night-soft">
        {start !== null ? (
          <iframe
            key={start}
            src={`https://www.loom.com/embed/${encodeURIComponent(loomId)}?autoplay=1${start ? `&t=${start}` : ""}`}
            title={title}
            allow="autoplay; fullscreen"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStart(0)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white"
          >
            {poster ? (
              <Image src={poster} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover opacity-60" />
            ) : (
              <span aria-hidden className="grid-paper-dark absolute inset-0" />
            )}
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 ease-clean group-hover:scale-105">
              <Play size={24} className="translate-x-0.5 fill-current" aria-hidden />
            </span>
            <span className="relative text-sm font-medium">
              Play walkthrough <span className="text-white/70">· loads from Loom</span>
            </span>
          </button>
        )}
      </div>
      {chapters.length ? (
        <figcaption>
          <ul className="mt-3 flex flex-wrap gap-2">
            {chapters.map((c) => (
              <li key={c.label}>
                <button
                  type="button"
                  onClick={() => setStart(c.at ?? 0)}
                  className={cn(
                    "inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-colors",
                    "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
                  )}
                >
                  {c.at !== undefined ? <span className="font-mono text-white/70">{clock(c.at)}</span> : null}
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </figcaption>
      ) : null}
    </figure>
  );
}
