export { cn } from "cn"

/**
 * Prefix a path in `public/` with the site's basePath.
 *
 * `next/image` goes through lib/image-loader.ts instead. Use this for
 * everything that doesn't: CSS `url(...)`, <video src>, <video poster>.
 * Without it those 404 on GitHub Pages, which serves from /hado-music.
 */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return path.startsWith("/") ? `${base}${path}` : path;
}
