import { cn } from "@/lib/utils";

/** One max-width and one gutter for the whole site. */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-6 md:px-12", className)}
      {...props}
    />
  );
}
