import type { MetadataRoute } from "next";

const BASE = "https://risetra-six.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/ruang-kerja/"] }],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
