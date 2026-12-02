import type { MetadataRoute } from "next";

import { blogPosts } from "@/constants/blogData";
import { menuItems } from "@/constants/menuData";

const staticRoutes = ["", "/menu", "/gallery", "/blog", "/contact"];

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
      url: siteUrl + "/menu/" + item.slug,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}

function getSiteUrl() {
  return (
    process.env.SITE_URL ||
    (process.env.VERCEL_URL
      ? "https://" + process.env.VERCEL_URL
      : "http://localhost:3000")
  ).replace(/\/$/, "");
}
