"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import type { MediaItem, Shape } from "@/content/types";

/** Ratios lifted from the original Figma slots, so proportions are unchanged. */
const ratios: Record<Shape, number> = {
  wide: 426 / 301,
  tall: 298 / 469,
  square: 452 / 469,
  banner: 452 / 242,
};

function tikTokId(src: string) {
  return src.match(/video\/(\d+)/)?.[1] ?? "";
}

export function MediaCard({ item }: { item: MediaItem }) {
  const [hoverCapable, setHoverCapable] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only preview on hover where hovering is real. On touch the first tap
  // used to fire a synthetic mouseenter and swallow the click.
  useEffect(() => {
    setHoverCapable(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    );
  }, []);

  const id = item.type === "tiktok" ? tikTokId(item.src) : "";

  const start = () => {
    if (!hoverCapable) return;
    setPlaying(true);
    videoRef.current?.play().catch(() => {});
  };

  const stop = () => {
    if (!hoverCapable) return;
    setPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <a
      href={item.src}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={start}
      onMouseLeave={stop}
      className={cn(
        "group border-border focus-visible:ring-ring relative block overflow-hidden border",
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
      )}
    >
      <AspectRatio ratio={ratios[item.shape]}>
        {item.thumbnail && (
          <Image
            src={item.thumbnail}
            alt={item.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cn(
              "object-cover transition-opacity duration-300",
              playing && "opacity-0",
            )}
          />
        )}

        {item.type === "video" && (
          <video
            ref={videoRef}
            src={item.src}
            loop
            muted
            playsInline
            className="size-full object-cover"
          />
        )}

        {item.type === "tiktok" && playing && id && (
          <iframe
            title={item.alt}
            // player/v1 is the bare player. embed/v2 wraps the video in
            // TikTok's white card with avatar, caption and share buttons.
            src={`https://www.tiktok.com/player/v1/${id}?autoplay=1&loop=1&muted=1&controls=0&progress_bar=0&play_button=0&volume_control=0&fullscreen_button=0&timestamp=0&closed_caption=0&description=0&music_info=0&rel=0&native_context_menu=0`}
            loading="lazy"
            allow="autoplay; encrypted-media"
            className="absolute inset-0 size-full border-0"
          />
        )}

        {/* Touch devices get something to aim at. */}
        {!hoverCapable && (
          <span
            aria-hidden
            className="bg-background/60 text-foreground absolute right-3 bottom-3 grid size-10 place-items-center rounded-full backdrop-blur"
          >
            <Play className="size-4 fill-current" />
          </span>
        )}
      </AspectRatio>
    </a>
  );
}
