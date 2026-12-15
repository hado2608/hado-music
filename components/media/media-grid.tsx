import { MediaCard } from "./media-card";
import { Reveal } from "@/components/layout/reveal";
import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Pinterest-style masonry via CSS columns. A fixed grid puts every item in a
 * row, so one tall card leaves a hole beside every short one; columns let
 * each card keep its own height and pack tight.
 *
 * Trade-off: reading order runs down each column rather than across. For a
 * gallery that is fine, and DOM order is unchanged for screen readers.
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
    <div className={cn("columns-1 gap-5 sm:columns-2 lg:columns-3", className)}>
      {items.map((item, i) => (
        <div key={item.src} className="mb-5 break-inside-avoid">
          <MediaCard item={item} />
        </div>
      ))}
    </div>
  );
}
