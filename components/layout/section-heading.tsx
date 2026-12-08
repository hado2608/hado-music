import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  /** Pink star on dark surfaces, cream star on light ones. */
  star?: "default" | "pink" | "none";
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
    <div className={cn("mb-10", className)}>
      <div className="flex items-center gap-1">
        {star !== "none" && (
          <Image
            src={star === "pink" ? "/images/star-pink.svg" : "/images/star.svg"}
            alt=""
            aria-hidden
            width={100}
            height={100}
            className="size-[clamp(2.25rem,6.9cqw,6.25rem)] shrink-0"
          />
        )}
        <Tag className="font-serif text-heading leading-none">{children}</Tag>
      </div>
      {subtitle && (
        <p className="text-muted-foreground mt-2 text-lead md:pl-[clamp(2.25rem,6.9cqw,6.25rem)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
