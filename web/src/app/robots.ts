import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://imager.josumaru.dev/sitemap.xml",
    host: "https://imager.josumaru.dev",
  };
}
