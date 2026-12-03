"use client";

import Link from "next/link";
import { Share2 } from "lucide-react";
import { useState } from "react";

import { BlogShareModal } from "@/components/blog/BlogShareModal";
import { MarkdownRenderContent } from "@/components/MarkdownRenderContent";
import { ResilientImage } from "@/components/ui/ResilientImage";
import type { BlogPost } from "@/constants/blogData";

type BlogDetailViewProps = {
  post: BlogPost;
  relatedPosts: BlogPost[];
};

export function BlogDetailView({ post, relatedPosts }: BlogDetailViewProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);

  return (
    <main id="main-content" className="relative min-h-screen pt-nav-h">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <span className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-gold-500/[0.09] blur-[110px]" />
        <span className="absolute -right-40 top-[42rem] h-96 w-96 rounded-full bg-green-500/[0.07] blur-[110px]" />
      </div>

      <article className="relative z-raised mx-auto w-full max-w-container px-container-x py-12 sm:py-16 lg:py-20">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="text-sm font-semibold text-gold-400 underline decoration-gold-500/40 underline-offset-4 transition-colors duration-200 hover:text-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
          >
            All stories
          </Link>
          <span className="text-sm font-semibold text-green-500">
            {post.category}
          </span>
        </div>

        <header className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(21rem,0.86fr)] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="text-lg font-semibold text-gold-500 sm:text-xl">
              Blog / <span className="text-green-500">Àwọn ìtàn</span>
            </p>
            <h1 className="mt-4 break-words font-display text-4xl font-bold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 text-base font-medium leading-8 text-white/70 sm:text-lg">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-white/55">
              <span>By {post.author}</span>
              <span aria-hidden="true" className="text-gold-500">
                ·
              </span>
              <span>{formatBlogDate(post.publishedAt)}</span>
              <span aria-hidden="true" className="text-gold-500">
                ·
              </span>
              <span>{post.readTime}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-gold-500 px-5 py-3 text-sm font-bold text-charcoal-900 transition-colors duration-200 hover:bg-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
            >
              <Share2 aria-hidden="true" className="h-4 w-4" />
              Share story
            </button>
          </div>

          <div className="relative isolate mx-auto aspect-[4/3] w-full max-w-3xl lg:mx-0">
            <span
              aria-hidden="true"
              className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/90"
            />
              <div className="absolute bottom-[8%] left-0 right-[8%] top-0 overflow-hidden rounded-md bg-transparent">
              <ResilientImage
                src={post.image}
                alt={post.imageAlt ?? post.title}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-16">
          <section
            aria-labelledby="article-content-title"
            className="min-w-0 max-w-3xl text-base leading-8 text-white/75"
          >
            <h2 id="article-content-title" className="sr-only">
              Article content
            </h2>
            <MarkdownRenderContent
              content={post.markdownContent ?? post.content.join("\n\n")}
            />
          </section>

          {relatedPosts.length > 0 ? (
            <aside className="min-w-0 self-start lg:sticky lg:top-24">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gold-500">
                    More from the table
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold text-white">
                    Related stories
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="shrink-0 text-sm font-semibold text-green-500 underline decoration-green-500/40 underline-offset-4 transition-colors duration-200 hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
                >
                  All stories
                </Link>
              </div>

              <div className="scrollbar-none flex snap-x gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden lg:block lg:space-y-4 lg:overflow-visible lg:pb-0">
                {relatedPosts.map((relatedPost) => (
                  <RelatedStoryCard key={relatedPost.id} post={relatedPost} />
                ))}
              </div>
            </aside>
          ) : null}
        </div>
      </article>

      <BlogShareModal
        excerpt={post.excerpt}
        isOpen={isShareOpen}
        title={post.title}
        onClose={() => setIsShareOpen(false)}
      />
    </main>
  );
}

function RelatedStoryCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid w-[19rem] max-w-[86vw] shrink-0 snap-start grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 rounded-lg bg-white/[0.025] p-3 transition-colors duration-200 hover:bg-white/[0.055] lg:w-full lg:max-w-none"
    >
      <div className="relative isolate aspect-square w-full">
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 top-[16%] w-[82%] rounded-sm bg-gold-500/80 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
        />
        <div className="absolute bottom-[10%] left-0 right-[10%] top-0 overflow-hidden rounded-sm bg-transparent">
          <ResilientImage
            src={post.image}
            alt={post.imageAlt ?? post.title}
            fill
            sizes="104px"
            className="object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <div className="min-w-0 py-1">
        <p className="text-xs font-bold uppercase tracking-wider text-green-500">
          {post.category}
        </p>
        <h3 className="mt-2 line-clamp-2 font-display text-lg font-bold leading-tight text-white transition-colors duration-200 group-hover:text-gold-400">
          {post.title}
        </h3>
        <p className="mt-2 text-sm font-semibold text-white/50">
          {post.readTime}
        </p>
      </div>
    </Link>
  );
}

function formatBlogDate(dateValue: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateValue));
}
