import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/app", "/auth", "/sign-up", "/s/"],
    },
    sitemap: "https://whatsme.site/sitemap.xml",
  };
}
