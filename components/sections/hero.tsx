import Image from "next/image";
import { RisoTexture } from "@/components/layout/riso-texture";
import { site } from "@/content/site";

/**
 * The one place the collage survives. Figma's absolute pixel coordinates
 * became percentages so the composition scales instead of cropping, and
 * recomposes rather than stacks on narrow screens. Rotation is
 * scale-invariant, so the angle holds at every width.
 *
 * Navigation lives in the site header, not here.
 */
export function Hero() {
  return (
    <section className="surface-maroon section-container bg-background relative min-h-[100svh] overflow-hidden">
      <Image
        src="/images/hero-photo.jpg"
        alt={site.name}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_28%]"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundColor: "var(--hero-scrim)" }}
      />

      <Image
        src="/images/image3.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="rotate-90 scale-150 object-cover opacity-20"
      />

      <RisoTexture />

      {/* Name stacked over the tagline, as one tilted block. */}
      <div
        className="absolute z-20 origin-left -rotate-[5deg] md:-rotate-[8.93deg]
                   top-[26%] left-[6%] md:top-[30%] md:left-[44%]"
      >
        <p className="font-serif text-display leading-[0.85] text-foreground italic whitespace-nowrap">
          {site.name}
        </p>
        <h1 className="font-serif text-subhead text-foreground whitespace-nowrap">
          {site.tagline}
        </h1>
      </div>
    </section>
  );
}
