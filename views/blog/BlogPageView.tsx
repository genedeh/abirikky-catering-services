"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

import { EmptyStateCard } from "@/components/ui/EmptyStateCard";
import { ErrorStateCard } from "@/components/ui/ErrorStateCard";
import { ResilientImage } from "@/components/ui/ResilientImage";
import type { BlogPost } from "@/constants/blogData";
import { useBlogPostsQuery } from "@/hooks/useBlogQueries";

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_COUNT = 6;

export function BlogPageView({
  initialPosts,
}: {
  initialPosts: BlogPost[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [visiblePosts, setVisiblePosts] = useState<BlogPost[]>(
    initialPosts.slice(0, INITIAL_VISIBLE_COUNT),
  );
  const blogQuery = useBlogPostsQuery({
    page,
    limit: page === 1 ? INITIAL_VISIBLE_COUNT : LOAD_MORE_COUNT,
    search: searchQuery,
  });
  const hasMorePosts = Boolean(blogQuery.data?.pagination.hasNextPage);

  useEffect(() => {
    if (!blogQuery.data) {
      return;
    }

    queueMicrotask(() => {
      setVisiblePosts((currentPosts) => {
        if (page === 1) {
          return blogQuery.data.items;
        }

        const existingIds = new Set(currentPosts.map((post) => post.id));
        const nextPosts = blogQuery.data.items.filter(
          (post) => !existingIds.has(post.id),
        );

        return [...currentPosts, ...nextPosts];
      });
    });
  }, [blogQuery.data, page]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
    setVisiblePosts([]);
  };

  const featuredPost =
    visiblePosts.find((post) => post.featured) ?? visiblePosts[0] ?? null;
  const otherPosts = featuredPost
    ? visiblePosts.filter((post) => post.id !== featuredPost.id)
    : [];

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden pt-nav-h">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-48 h-96 w-96 rounded-full bg-gold-500/[0.09] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[52rem] h-96 w-96 rounded-full bg-green-500/[0.07] blur-[110px]"
      />

      <section
        aria-labelledby="blog-page-title"
        className="relative mx-auto w-full max-w-container px-container-x py-14 sm:py-20 lg:py-24"
      >
        <header className="relative z-raised grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] md:items-end">
          <div>
            <p className="text-lg font-semibold text-gold-500 sm:text-xl">
              Blog / <span className="text-green-500">Àwọn ìtàn</span>
            </p>
            <h1
              id="blog-page-title"
              className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[0.98] text-white sm:text-6xl lg:text-7xl"
            >
              Fresh notes from the Abirikky table
            </h1>
          </div>
          <p className="max-w-lg text-base font-medium leading-8 text-white/70 md:justify-self-end md:pb-1 md:text-right sm:text-lg">
            Catering ideas, Nigerian food stories, and event notes for hosts who
            want every gathering to feel thoughtful.
          </p>
        </header>

        <div className="relative z-raised mt-9">
          <label className="relative block w-full max-w-lg">
            <span className="sr-only">Search stories</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search stories"
              className="h-12 w-full rounded-xl bg-white/[0.055] pl-12 pr-5 text-base font-medium text-white outline-none transition-colors duration-200 placeholder:text-white/45 focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </label>
        </div>

        {blogQuery.isError && visiblePosts.length === 0 && !blogQuery.data ? (
          <ErrorStateCard
            description="We could not load the blog posts. Refresh and try again."
            isRefreshing={blogQuery.isFetching}
            onRefresh={() => void blogQuery.refetch()}
          />
        ) : blogQuery.isLoading && visiblePosts.length === 0 ? (
          <BlogGridSkeleton />
        ) : featuredPost ? (
          <div className="relative z-raised mt-12">
            <FeaturedBlogStory post={featuredPost} />

            {otherPosts.length > 0 ? (
              <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
                {otherPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-12">
            <EmptyStateCard
              title="No stories found"
              description="Try a different search to find more Abirikky stories."
            />
          </div>
        )}

        {hasMorePosts ? (
          <div className="relative z-raised mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (!blogQuery.isFetching) {
                  setPage((currentPage) => currentPage + 1);
                }
              }}
              disabled={blogQuery.isFetching}
              className="rounded-md bg-gold-500 px-8 py-3.5 text-sm font-bold text-charcoal-900 transition-colors duration-200 hover:bg-gold-400 disabled:cursor-wait disabled:opacity-60"
            >
              {blogQuery.isFetching ? "Loading stories" : "Load more stories"}
            </button>
          </div>
        ) : null}
      </section>
    </main>
  );
}

function FeaturedBlogStory({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-center lg:gap-12"
    >
      <div className="relative isolate aspect-[4/3] w-full">
        <span
          aria-hidden="true"
          className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/90 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
        />
        <div className="absolute bottom-[8%] left-0 right-[8%] top-0 overflow-hidden rounded-md bg-transparent">
          <ResilientImage
            src={post.image}
            alt={post.imageAlt ?? post.title}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold-400">
          Featured story <span className="px-2 text-white/35">/</span>
          <span className="text-green-500">{post.category}</span>
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white transition-colors duration-200 group-hover:text-gold-400 sm:text-4xl lg:text-5xl">
          {post.title}
        </h2>
        <p className="mt-5 text-base font-medium leading-8 text-white/70">
          {post.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-white/55">
          <span>{formatBlogDate(post.publishedAt)}</span>
          <span aria-hidden="true" className="text-gold-500">
            ·
          </span>
          <span>{post.readTime}</span>
        </div>
        <span className="mt-7 inline-flex text-sm font-bold text-green-500 underline decoration-green-500/50 underline-offset-4 transition-colors duration-200 group-hover:text-gold-400">
          Read story
        </span>
      </div>
    </Link>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
    >
      <div className="relative isolate aspect-[4/3] w-full">
        <span
          aria-hidden="true"
          className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/85 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
        />
        <div className="absolute bottom-[8%] left-0 right-[8%] top-0 overflow-hidden rounded-md bg-transparent">
          <ResilientImage
            src={post.image}
            alt={post.imageAlt ?? post.title}
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <div className="pt-5">
        <p className="text-sm font-semibold text-gold-400">
          {post.category} <span className="px-2 text-white/35">·</span>
          <span className="text-white/55">{formatBlogDate(post.publishedAt)}</span>
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-white transition-colors duration-200 group-hover:text-gold-400 sm:text-3xl">
          {post.title}
        </h2>
        <p className="mt-3 text-base leading-7 text-white/65">{post.excerpt}</p>
        <p className="mt-4 text-sm font-semibold text-white/50">{post.readTime}</p>
      </div>
    </Link>
  );
}

function BlogGridSkeleton() {
  return (
    <div className="mt-12 animate-pulse" aria-hidden="true">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-center">
        <div className="relative aspect-[4/3]">
          <div className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/35" />
          <div className="absolute bottom-[8%] left-0 right-[8%] top-0 rounded-md bg-white/10" />
        </div>
        <div className="space-y-5">
          <div className="h-4 w-48 rounded-full bg-gold-500/20" />
          <div className="h-12 max-w-xl rounded-lg bg-white/10" />
          <div className="h-24 max-w-lg rounded-lg bg-white/[0.06]" />
        </div>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: INITIAL_VISIBLE_COUNT - 1 }, (_, index) => (
          <div key={index}>
            <div className="relative aspect-[4/3]">
              <div className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/25" />
              <div className="absolute bottom-[8%] left-0 right-[8%] top-0 rounded-md bg-white/10" />
            </div>
            <div className="mt-5 h-4 w-40 rounded-full bg-white/10" />
            <div className="mt-3 h-8 rounded-lg bg-white/10" />
            <div className="mt-3 h-16 rounded-lg bg-white/[0.06]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function formatBlogDate(dateValue: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateValue));
}
