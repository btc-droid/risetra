import type { MetadataRoute } from "next";

const BASE = "https://risetra-six.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/fitur`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/harga`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/aturan`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/daftar`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/masuk`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/privasi`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/syarat`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/kontak`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/ruang-kerja`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];
}
