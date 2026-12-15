import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://whatsme.site", changeFrequency: "weekly", priority: 1 },
    { url: "https://whatsme.site/privacy", changeFrequency: "monthly", priority: 0.5 },
    { url: "https://whatsme.site/terms", changeFrequency: "monthly", priority: 0.5 },
  ];
}
