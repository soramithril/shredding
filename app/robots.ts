import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Static export has no server to generate this on request, so it is emitted as
// a plain file at build time.
export const dynamic = "force-static";


export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
