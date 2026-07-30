import type { NextConfig } from "next";

// GitHub Pages serves from a repo subpath, so PAGES=1 produces a static export
// with a basePath. Default builds (Vercel / local dev) are unaffected.
const isPages = process.env.PAGES === "1";
const repo = "upgrad-redesign";
const basePath = isPages ? `/${repo}` : "";

const nextConfig: NextConfig = {
  // Exposed to components so public-asset <img> srcs can be basePath-aware
  // (next/image does not prepend basePath to unoptimized srcs).
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_ORIGIN: isPages ? "https://mindninjax.github.io" : "http://localhost:3000",
  },
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          dangerouslyAllowSVG: true,
          contentDispositionType: "attachment",
          contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
        },
      }),
};

export default nextConfig;
