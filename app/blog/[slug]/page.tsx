import type { Metadata } from "next";

import { blogPosts, blogPostsBySlug } from "@/constants/blogData";
import { BlogDetailView } from "@/views/blog/BlogDetailView";

type BlogDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsBySlug[slug];

  if (!post) {
    return {
      title: "Blog Not Found | Abirikky Blog",
      description: "This Abirikky blog post is not available right now.",
    };
  }

  const title = post.title + " | Abirikky Blog";
  const description =
    post.excerpt || "Read the latest catering story from Abirikky.";
  const canonicalUrl = "/blog/" + post.slug;
  const images = post.image
    ? [{ url: post.image, alt: post.imageAlt ?? post.title }]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonicalUrl,
      publishedTime: post.publishedAt,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;

  return <BlogDetailView slug={slug} />;
}
