import type { NextConfig } from "next";

/**
 * GitHub Pages serves plain files from a CDN — there is no Node process behind
 * it — so the site is exported to static HTML at build time. That suits this
 * site exactly: every page is already pre-rendered and the only interactive
 * parts (the estimator, the ZIP checker, the menu) run in the browser.
 *
 * Two environment variables control where it thinks it lives. The deploy
 * workflow sets both; locally they are unset and everything runs from the root.
 *
 *   NEXT_PUBLIC_BASE_PATH   "/shredding" for a project page, "" for a domain
 *   NEXT_PUBLIC_SITE_URL    the full public URL, used for canonicals + sitemap
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",

  // A project page lives at /<repo>/, so every internal link and asset URL
  // needs that prefix. Next applies it to <Link>, /_next assets and metadata
  // automatically — which is why nothing else in the codebase hardcodes a path.
  basePath,
  assetPrefix: basePath || undefined,

  // Pages has no image optimiser. Photos are served as uploaded, which is why
  // /public/photos/README.txt asks for sensibly sized files.
  images: { unoptimized: true },

  // Emits /about/index.html rather than /about.html. Pages resolves directory
  // URLs reliably; extensionless files are less predictable.
  trailingSlash: true,
};

export default nextConfig;
