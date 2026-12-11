import type { MetadataRoute } from "next";
import { absUrl, lastReviewed, pageMeta } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(lastReviewed);
  return Object.keys(pageMeta).map((p) => ({
    url: absUrl(p),
    lastModified,
    changeFrequency: p === "/" || p === "/subscription-options" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.includes("privacy") || p.includes("terms") || p.includes("advertiser") ? 0.3 : 0.7,
  }));
}

export const dynamic = "force-static";
