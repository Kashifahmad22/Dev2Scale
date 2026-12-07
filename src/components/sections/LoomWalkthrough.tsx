"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Click-to-load Loom facade: no third-party script until the visitor asks.
 */
export function LoomWalkthrough({ loomId, title }: { loomId: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-night-soft">
      {loaded ? (
        <iframe
          src={`https://www.loom.com/embed/${loomId}?autoplay=1`}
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
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white"
        >
          <span aria-hidden className="grid-paper-dark absolute inset-0" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 ease-clean group-hover:scale-105">
            <Play size={24} className="translate-x-0.5 fill-current" aria-hidden />
          </span>
          <span className="relative text-sm font-medium">
            Play walkthrough <span className="text-white/60">· loads from Loom</span>
          </span>
        </button>
      )}
    </div>
  );
}
