import { cn } from "@/lib/utils";

type Surface = "maroon" | "cream" | "charcoal" | "teal";

const surfaces: Record<Surface, string> = {
  maroon: "surface-maroon",
  cream: "surface-cream",
  charcoal: "surface-charcoal",
  teal: "surface-teal",
};

/**
 * Every band of the site. Carries the surface tokens so components inside
 * pick up the right colours, and `section-container` so the fluid `cqw`
 * type always has a container to measure.
 */
export function Section({
  surface = "maroon",
  inner = false,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  surface?: Surface;
  /** A page's own top section: adds clearance for the fixed header. */
  inner?: boolean;
}) {
  return (
    <section
      data-surface={surface}
      className={cn(
        surfaces[surface],
        "section-container relative scroll-mt-20 bg-background text-foreground",
        // Full-viewport bands from `md` up only. On a phone a forced
        // 100svh leaves half-empty bands, and — worse — it can leave a
        // short page a few pixels taller than the screen, which makes
        // mobile browsers fight their own collapsing toolbar and snap
        // the page back to the top. Sized to content, that cannot happen.
        "flex flex-col justify-center md:min-h-svh",
        "py-16 md:py-24",
        // Inner pages start under the fixed header.
        inner && "pt-28 md:pt-32",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
