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
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { surface?: Surface }) {
  return (
    <section
      className={cn(
        surfaces[surface],
        "section-container relative scroll-mt-20 bg-background text-foreground",
        // Each band fills the viewport. `flex-col justify-center` centres
        // short content; taller content just grows past 100svh.
        "flex min-h-svh flex-col justify-center",
        "py-16 md:py-24",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
