/**
 * Static export has no image optimizer, so this loader just hands the path
 * straight back — with `basePath` in front of it.
 *
 * That prefix is the whole reason this file exists. `next/image` does NOT
 * apply `basePath` when `images.unoptimized` is set, so every photo 404'd
 * on GitHub Pages. A custom loader runs for every <Image>, including on a
 * static export, which makes it the one reliable place to add it.
 */
export default function imageLoader({ src }: { src: string }): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") ? `${base}${src}` : src;
}
