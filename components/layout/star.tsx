import { cn } from "@/lib/utils";

/**
 * The hand-drawn star that hangs off the left of every heading.
 *
 * This used to be two SVG files, identical
 * apart from their baked-in fills — which is why the star came out as a
 * dark blob on the dark surfaces. Inline, it takes its body from
 * `currentColor` and its eyes from the surface's own background, so it
 * inverts itself on every band and can never be wrong again.
 */
export function Star({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path
        d="M36.3278 26.2839C35.791 23.7122 39.0953 22.1786 40.7129 24.2487L50.8516 37.2232C51.6112 38.1953 52.9696 38.4619 54.0403 37.8489L68.3304 29.6683C70.6104 28.3631 73.0901 31.0317 71.6212 33.2099L62.4147 46.8617C61.7249 47.8845 61.8911 49.2588 62.8049 50.0876L75.001 61.1504C76.9469 62.9155 75.1752 66.0984 72.6497 65.3745L56.8211 60.8373C55.6352 60.4973 54.3795 61.0801 53.8736 62.2053L47.1211 77.2231C46.0437 79.6192 42.4691 78.9177 42.3772 76.2921L41.801 59.8362C41.7579 58.6032 40.8156 57.5891 39.5891 57.4557L23.2197 55.6744C20.608 55.3902 20.1705 51.7737 22.6391 50.875L38.1117 45.2419C39.2709 44.8198 39.9442 43.6103 39.6921 42.4026L36.3278 26.2839Z"
        fill="currentColor"
      />
      <circle cx="42.6205" cy="47.8979" r="1.44029" fill="var(--background)" />
      <circle cx="53.1111" cy="43.4804" r="1.44029" fill="var(--background)" />
    </svg>
  );
}
