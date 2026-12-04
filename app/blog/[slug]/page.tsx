import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { blogPosts, blogPostsBySlug } from "@/constants/blogData";
import { getBlogPost } from "@/services/localContentService";
import { getSiteUrl, serializeJsonLd } from "@/utils/siteUrl";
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
      title: "Story not found",
      description: "This Abirikky blog post is not available right now.",
    };
  }

  const title = post.title;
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
  const { post, relatedPosts } = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/blog/${post.slug}`;
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [`${siteUrl}${post.image}`],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": post.author.startsWith("Chef ") ? "Person" : "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Abirikky Catering",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logoMark.webp`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostingSchema) }}
      />
      <BlogDetailView post={post} relatedPosts={relatedPosts} />
    </>
  );
}
