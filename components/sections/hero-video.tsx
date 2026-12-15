"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/utils";

/**
 * The hero clip: Ha singing, silent, on a loop.
 *
 * `muted` and `playsInline` are not decoration — without both, iOS and
 * every current desktop browser refuse to autoplay. The encode has no
 * audio track at all (scripts: `ffmpeg -an`), so there is nothing to
 * hear even if a browser ignored the attribute.
 *
 * `poster` carries the first paint, so the hero is never an empty hole
 * while the video loads, and it is what stands in permanently for anyone
 * who has asked their system for less motion.
 *
 * The clip is portrait, but it is framed as a wide landscape window:
 * `object-cover` crops the top and bottom off, which is where the
 * ceiling and the backs of heads are, and keeps the stage. The window is
 * inset rather than full-bleed, so the band around it reads as a margin.
 * `object-position` sits above centre to hold Ha in the frame.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setStill(mq.matches);
      if (mq.matches) ref.current?.pause();
      else void ref.current?.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center p-5 md:p-10">
      {/*
        Landscape from `sm` up. On a phone a 16:9 window inside a
        full-height hero is a thin band swimming in background, so the
        crop stays tallish there — still cut top and bottom off the
        portrait source, just not as hard.
      */}
      <div className="aspect-[4/5] w-full max-w-[1500px] sm:aspect-video">
        <video
          ref={ref}
          // eslint-disable-next-line jsx-a11y/media-has-caption -- silent, decorative
          aria-hidden
          autoPlay={!still}
          muted
          loop
          playsInline
          preload="metadata"
          poster={asset("/images/hero-poster.jpg")}
          className="size-full object-cover object-[center_42%]"
        >
          <source src={asset("/videos/hero.mp4")} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
