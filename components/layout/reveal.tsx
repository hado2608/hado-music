"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Phase = "static" | "hidden" | "shown";

/**
 * Fades and lifts its children into place the first time they scroll into
 * view, then stops watching. Deliberately small: a 12px rise over 500ms,
 * enough to feel alive without turning the page into a slideshow.
 *
 * It starts in "static" — fully visible, no transition — and only arms
 * itself once mounted. Two things fall out of that, both deliberate:
 *
 *   - The server-rendered HTML is visible. If JavaScript never runs, or
 *     `prefers-reduced-motion` is set, the page reads normally instead of
 *     being a column of invisible blocks.
 *   - Anything already on screen at mount is left alone. Only blocks
 *     below the fold arm, so nothing the reader is looking at flickers
 *     out and back in.
 */
export function Reveal({
  children,
  className,
  /** Milliseconds, for staggering a row or a grid. */
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return; // stays "static": visible, still.
    }

    // Already in view? Leave it be rather than flashing it out.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setPhase("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("shown");
        io.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        phase !== "static" &&
          "transition-[opacity,transform] duration-500 ease-out",
        phase === "hidden" && "translate-y-3 opacity-0",
        className,
      )}
      style={phase === "static" ? undefined : { transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
