import { cn } from "@/lib/utils";
import { Star } from "./star";
import { Reveal } from "./reveal";

type Props = {
  children: React.ReactNode;
  /**
   * "default" takes the surface's own text colour, so the star inverts
   * with the band. "accent" is the pink one. "none" drops it.
   */
  star?: "default" | "accent" | "none";
  subtitle?: string;
  as?: "h1" | "h2";
  className?: string;
};

/**
 * The oversized serif heading with a star hanging off its left edge.
 * Used on every page, so the star offset is defined once here.
 */
export function SectionHeading({
  children,
  star = "default",
  subtitle,
  as: Tag = "h2",
  className,
}: Props) {
  return (
    <Reveal className={cn("mb-10", className)}>
      <div className="flex items-center gap-1">
        {star !== "none" && (
          <Star
            className={cn(
              "size-[clamp(2.25rem,6.9cqw,6.25rem)]",
              star === "accent" && "text-primary",
            )}
          />
        )}
        <Tag className="font-serif text-heading leading-none">{children}</Tag>
      </div>
      {subtitle && (
        <p className="text-muted-foreground mt-2 text-lead md:pl-[clamp(2.25rem,6.9cqw,6.25rem)]">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
