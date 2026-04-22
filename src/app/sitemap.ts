import type { MetadataRoute } from "next"
import { POSTS } from "./blog/data"

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts: MetadataRoute.Sitemap = POSTS.map((post) => ({
    url: `https://www.sailorswft.com/blog/${post.slug}`,
    lastModified: new Date(post.dateIso),
    changeFrequency: "monthly" as const,
    priority: post.category === "Shop Info" ? 0.7 : 0.6,
  }))

  return [
    {
      url: "https://www.sailorswft.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.sailorswft.com/raul",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.sailorswft.com/emma",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.sailorswft.com/aftercare",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.65,
    },
    {
      url: "https://www.sailorswft.com/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    },
    ...blogPosts,
  ]
}
