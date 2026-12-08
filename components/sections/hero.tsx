import Image from "next/image";
import Link from "next/link";
import { RisoTexture } from "@/components/layout/riso-texture";
import { site, visibleNav } from "@/content/site";

/**
 * The one place the collage survives. Figma's absolute pixel coordinates
 * become percentages so the composition scales instead of cropping, and
 * recomposes rather than stacks on narrow screens. Rotation is
 * scale-invariant, so the angles are unchanged at every width.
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
      <div aria-hidden className="absolute inset-0 bg-black/20" />

      <Image
        src="/images/image3.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="rotate-90 scale-150 object-cover opacity-20"
      />

      <RisoTexture />

      {/* Name — bottom left, the signature tilt */}
      <p
        className="absolute z-20 origin-left font-serif text-display text-[color:var(--brand-pink)] italic whitespace-nowrap
                   bottom-[20%] left-[8%] -rotate-[16.79deg]
                   md:bottom-[12%] md:left-[6%]"
      >
        {site.name}
      </p>

      {/* Subtitle + nav — top right on desktop, upper left on mobile.
          Rotation eases to -5deg on narrow screens so the last line
          clears the viewport edge. */}
      <div
        className="absolute z-20 origin-left -rotate-[5deg] md:-rotate-[8.93deg]
                   top-[16%] left-[6%] md:top-[38%] md:left-[56%]"
      >
        <h1 className="font-serif text-subhead text-foreground whitespace-nowrap">
          {site.tagline}
        </h1>
        <nav className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-serif text-navlink">
          {visibleNav().map((item, i) => (
            <span key={item.href} className="flex items-center gap-4">
              {i > 0 && <span className="text-muted-foreground/40">x</span>}
              <Link href={item.href} className="nav-link text-muted-foreground">
                {item.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
