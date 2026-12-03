import blogContent from "@/content/blog.json";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string[];
  markdownContent: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  featured: boolean;
};

export const blogPosts: BlogPost[] = blogContent.map((post) => ({
  ...post,
  content: post.body,
  markdownContent: post.body.join("\n\n"),
}));

export const blogPostsBySlug: Record<string, BlogPost> = Object.fromEntries(
  blogPosts.map((post) => [post.slug, post]),
);
