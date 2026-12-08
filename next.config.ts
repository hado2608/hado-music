import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // basePath and `output: "export"` were removed when the site moved off
  // GitHub Pages. Do not re-add `output: "export"`: it disables Server
  // Actions, image optimization, and the revalidation that makes past
  // shows drop off content/shows.ts on their own.
};

export default nextConfig;
