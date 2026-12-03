import type { MetadataRoute } from "next";

import { blogPosts } from "@/constants/blogData";
import { menuItems } from "@/constants/menuData";
import { getSiteUrl } from "@/utils/siteUrl";

const staticRoutes = ["", "/gallery", "/blog", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    ...staticRoutes.map((route) => ({
      url: siteUrl + route,
      lastModified: new Date(),
      changeFrequency: (route === "" ? "weekly" : "daily") as
        | "weekly"
        | "daily",
      priority: route === "" ? 1 : 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: siteUrl + "/blog/" + post.slug,
      lastModified: post.publishedAt || new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...menuItems.map((item) => ({
      url: `${siteUrl}/menu/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
