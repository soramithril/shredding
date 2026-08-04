import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Static export has no server to generate this on request, so it is emitted as
// a plain file at build time.
export const dynamic = "force-static";


/**
 * Generated sitemap. Search engines find every page here without crawling.
 * Add a route to the list and it's included automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; freq: "weekly" | "monthly" }[] =
    [
      { path: "/", priority: 1, freq: "weekly" },
      { path: "/services", priority: 0.9, freq: "monthly" },
      { path: "/quote", priority: 0.9, freq: "monthly" },
      { path: "/pricing", priority: 0.8, freq: "monthly" },
      { path: "/how-it-works", priority: 0.8, freq: "monthly" },
      { path: "/service-areas", priority: 0.7, freq: "monthly" },
      { path: "/faq", priority: 0.7, freq: "monthly" },
      { path: "/about", priority: 0.6, freq: "monthly" },
      { path: "/contact", priority: 0.6, freq: "monthly" },
      { path: "/privacy", priority: 0.2, freq: "monthly" },
      { path: "/terms", priority: 0.2, freq: "monthly" },
    ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.freq,
    priority: route.priority,
  }));
}
