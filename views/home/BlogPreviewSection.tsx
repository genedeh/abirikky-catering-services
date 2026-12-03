import Image from "next/image";
import Link from "next/link";

import { blogPosts } from "@/constants/blogData";

const featuredPosts = [...blogPosts]
  .filter((post) => post.featured)
  .sort(
    (firstPost, secondPost) =>
      new Date(secondPost.publishedAt).getTime() -
      new Date(firstPost.publishedAt).getTime(),
  )
  .slice(0, 3);

export function BlogPreviewSection() {
  return (
    <section className="relative isolate overflow-hidden px-container-x py-20 sm:py-24 lg:py-32">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-gold-500/[0.08] blur-[100px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-green-500/[0.07] blur-[110px]"
      />

      <div className="relative z-raised mx-auto w-full max-w-container">
        <header className="mb-10 grid gap-6 md:mb-12 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] md:items-end">
          <div>
            <p className="text-lg font-semibold text-gold-500 sm:text-xl">
              Blog / <span className="text-green-500">Àwọn ìtàn</span>
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              From the Abirikky table
            </h2>
          </div>
          <div className="md:justify-self-end md:text-right">
            <p className="max-w-md text-base font-medium leading-7 text-white/70">
              Food stories, hosting ideas, and a little more from behind the
              kitchen door.
            </p>
            <Link
              href="/blog"
              className="mt-4 inline-flex text-sm font-bold text-green-500 underline decoration-green-500/50 underline-offset-4 transition-colors duration-200 hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
            >
              Read all stories
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {featuredPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <div className="relative isolate aspect-[4/3] w-full">
                <span
                  aria-hidden="true"
                  className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/90 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                />
                <div className="absolute bottom-[8%] left-0 right-[8%] top-0 overflow-hidden rounded-md bg-transparent">
                  <Image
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
                  <span className="text-white/55">{formatDate(post.publishedAt)}</span>
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white transition-colors duration-200 group-hover:text-gold-400 sm:text-3xl">
                  {post.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-white/65">
                  {post.excerpt}
                </p>
                <p className="mt-4 text-sm font-semibold text-white/50">
                  {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateValue));
}
