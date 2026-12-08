import { MetadataRoute } from "next";

// lastModified is the day the content of a page last changed. Change it by hand
// together with the page: Google only uses the date while it stays accurate, so
// it must not become the build date.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: `${process.env.NEXT_PUBLIC_URL}`,
      lastModified: "2026-12-08",
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/about`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/contact`,
      lastModified: "2026-12-07",
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/privacy-policy`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/usage`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];
}
