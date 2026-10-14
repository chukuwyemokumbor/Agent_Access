import type { MetadataRoute } from "next";
import { PROPERTIES } from "@/data/properties";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...PROPERTIES.map((p) => ({
      url: `${site.url}/properties/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
