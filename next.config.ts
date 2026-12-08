import type { NextConfig } from "next";

/**
 * The site is published to GitHub Pages at hado2608.github.io/hado-music,
 * which means a static export served from a sub-path.
 *
 * Two consequences worth knowing before changing anything here:
 *
 * 1. `output: "export"` rules out Server Actions, Route Handlers that read
 *    the Request, and `revalidate`. Nothing uses them today — the contact
 *    form is a mailto link — but a real form or a mailing list would need
 *    a host that runs a server.
 * 2. Past shows therefore drop off content/shows.ts at BUILD time, not on
 *    a timer. A date that passes stays on the site until the next push.
 *
 * `NEXT_PUBLIC_BASE_PATH` is read by lib/image-loader.ts, which is what
 * keeps images working under the sub-path. Keep the two values in step.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
