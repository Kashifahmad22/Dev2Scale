import { MarkPoster } from "@/components/visuals/MarkPoster";
import type { SceneName } from "@/components/world/scenes";
import { cn } from "@/lib/utils";

/**
 * Room on the page for a 3D scene (components/world). Holds a still poster
 * until the scene is running, and wherever it can't run.
 */
export function WorldSlot({
  scene,
  images,
  className,
  posterClassName,
  children,
}: {
  scene: SceneName;
  /** Screenshots for the "gallery" scene. */
  images?: string[];
  className?: string;
  posterClassName?: string;
  /** Poster. Defaults to the logo mark. */
  children?: React.ReactNode;
}) {
  return (
    <div data-gl={scene} data-images={images?.join(",")} className={cn("pointer-events-none", className)}>
      <div className="world-poster grid h-full w-full place-items-center">
        {children ?? <MarkPoster className={cn("h-auto max-h-full w-full max-w-[30rem]", posterClassName)} />}
      </div>
    </div>
  );
}
