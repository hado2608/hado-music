import Image from "next/image";
import { RisoTexture } from "@/components/layout/riso-texture";
import { HeroVideo } from "./hero-video";
import { site } from "@/content/site";

/**
 * The one place the collage survives. Figma's absolute pixel coordinates
 * became percentages so the composition scales instead of cropping, and
 * recomposes rather than stacks on narrow screens. Rotation is
 * scale-invariant, so the angle holds at every width.
 *
 * `data-surface` tells the header which colours to wear over this band.
 * Navigation lives in the site header, not here.
 */
export function Hero() {
  return (
    <section
      data-surface="maroon"
      className="surface-maroon section-container bg-background relative min-h-[100svh] overflow-hidden"
    >
      <HeroVideo />

      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundColor: "var(--hero-scrim)" }}
      />

      {/*
        Texture wash, turned on its side. Rotating a `fill` image swaps
        its width and height, so on a wide screen it stopped short of
        both edges and left bare strips. A SQUARE of side
        max(100vw, 100vh) is the fix: it is at least as wide as the
        viewport and at least as tall, and rotating a square changes
        neither — so it covers at any aspect ratio, with no magic
        scale factor to outgrow.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2
                   size-[max(100vw,100vh)] -translate-x-1/2 -translate-y-1/2 rotate-90"
      >
        <Image
          src="/images/image3.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
      </div>

      <RisoTexture />

      {/*
        Name stacked over the tagline, as one tilted block, centred over
        the video frame. The tagline is allowed to wrap below `md`: held
        on one line it ran past the right edge of a 375px screen.
      */}
      <div
        className="absolute z-20 origin-center -rotate-[5deg] md:-rotate-[8.93deg]
                   top-[26%] left-[6%] right-[6%]
                   md:top-[28%] md:left-1/2 md:right-auto md:-translate-x-1/2 md:text-center"
      >
        <p className="font-serif text-display leading-[0.85] text-foreground italic">
          {site.name}
        </p>
        <h1 className="font-serif text-subhead text-foreground text-balance md:whitespace-nowrap">
          {site.tagline}
        </h1>
      </div>
    </section>
  );
}
