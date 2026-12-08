"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { cn, asset } from "@/lib/utils";
import type { MediaItem } from "@/content/types";

function tikTokId(src: string) {
  return src.match(/video\/(\d+)/)?.[1] ?? "";
}

export function MediaCard({ item }: { item: MediaItem }) {
  const [hoverCapable, setHoverCapable] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only preview on hover where hovering is real. On touch the first tap
  // would otherwise fire a synthetic mouseenter and swallow the click.
  useEffect(() => {
    setHoverCapable(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    );
  }, []);

  const isVideo = item.type === "video";
  const isTikTok = item.type === "tiktok";
  const id = isTikTok ? tikTokId(item.src) : "";

  // Self-hosted clips play in place. TikTok clips open on TikTok.
  const link = item.href ?? (isVideo ? undefined : item.src);

  const play = () => {
    // Instagram has no inline preview — its embed cannot be stripped of
    // the surrounding card, so the poster just links out.
    if (item.type === "instagram") return;
    setPlaying(true);
    videoRef.current?.play().catch(() => {});
  };

  const stop = () => {
    setPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const shell = cn(
    "group border-border focus-visible:ring-ring relative block w-full overflow-hidden border",
    "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
  );

  const body = (
    <div className="relative w-full" style={{ aspectRatio: `${item.w} / ${item.h}` }}>
      {isVideo ? (
        <video
          ref={videoRef}
          src={asset(item.src)}
          poster={item.thumbnail ? asset(item.thumbnail) : undefined}
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={item.alt}
          className="size-full object-cover"
        />
      ) : (
        <>
          {item.thumbnail && (
            <Image
              src={item.thumbnail}
              alt={item.alt}
              width={item.w}
              height={item.h}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                "size-full object-cover transition-opacity duration-300",
                playing && "opacity-0",
              )}
            />
          )}
          {playing && id && (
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
        </>
      )}

      {/* Touch devices get something to aim at. */}
      {!hoverCapable && !playing && (
        <span
          aria-hidden
          className="bg-background/60 text-foreground absolute right-3 bottom-3 grid size-10 place-items-center rounded-full backdrop-blur"
        >
          <Play className="size-4 fill-current" />
        </span>
      )}
    </div>
  );

  const hoverProps = hoverCapable
    ? { onMouseEnter: play, onMouseLeave: stop }
    : {};

  // A link out needs an anchor; a clip that plays in place needs a button.
  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={shell}
        {...hoverProps}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={playing ? `Pause: ${item.alt}` : `Play: ${item.alt}`}
      onClick={() => (playing ? stop() : play())}
      className={cn(shell, "cursor-pointer")}
      {...hoverProps}
    >
      {body}
    </button>
  );
}
