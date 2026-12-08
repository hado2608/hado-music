import { MediaCard } from "./media-card";
import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * The original Figma collage was a three-column masonry all along — the
 * seven slots fall into columns at x≈99, x≈573 (narrow) and x≈888. That is
 * what this grid reproduces, minus the absolute coordinates.
 */
export function MediaGrid({
  items,
  className,
}: {
  items: MediaItem[];
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr]",
        className,
      )}
    >
      {items.map((item, i) => (
        <div
          key={item.src}
          className={cn(
            // Middle column sits lower, as it did in the original composition.
            i % 3 === 1 && "lg:mt-[8%]",
          )}
        >
          <MediaCard item={item} />
        </div>
      ))}
    </div>
  );
}
