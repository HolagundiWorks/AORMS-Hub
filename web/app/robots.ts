import type { MetadataRoute } from "next";

/** AORMS-Hub is in development (owner, 2026-12-01): nothing is to be crawled or indexed on any host. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
