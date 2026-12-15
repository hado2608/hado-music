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
 * It is `object-contain` inside an inset box, not a full-bleed crop: the
 * clip is portrait, and cropping it to a wide screen threw away most of
 * the frame. Shown whole and centred, the band around it becomes a
 * margin rather than a loss.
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
        className="size-full object-contain"
      >
        <source src={asset("/videos/hero.mp4")} type="video/mp4" />
      </video>
    </div>
  );
}
