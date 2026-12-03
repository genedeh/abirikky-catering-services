import type { Metadata } from "next";

import { blogPosts } from "@/constants/blogData";
import { serializeJsonLd, getSiteUrl } from "@/utils/siteUrl";
import { BlogPageView } from "@/views/blog/BlogPageView";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read Abirikky's practical guides to Nigerian wedding menus, event catering, home delivery, and the food behind every gathering.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Abirikky Catering Blog",
    description:
      "Practical guides to Nigerian menus, event catering, and the food behind every gathering.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const siteUrl = getSiteUrl();
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Abirikky Catering Blog",
    url: `${siteUrl}/blog`,
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      image: `${siteUrl}${post.image}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogSchema) }}
      />
      <BlogPageView initialPosts={blogPosts} />
    </>
  );
}
