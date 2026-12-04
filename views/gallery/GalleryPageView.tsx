"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { EmptyStateCard } from "@/components/ui/EmptyStateCard";
import { ErrorStateCard } from "@/components/ui/ErrorStateCard";
import { ResilientImage } from "@/components/ui/ResilientImage";
import type { GalleryItem } from "@/constants/galleryData";
import { useGalleryItemsQuery } from "@/hooks/useGalleryQueries";

const ITEMS_PER_PAGE = 8;

const shapeClasses: Record<GalleryItem["shape"], string> = {
  tall: "aspect-[4/5]",
  wide: "aspect-[5/3]",
  square: "aspect-square",
  large: "aspect-[4/5]",
  medium: "aspect-[5/4]",
};

export function GalleryPageView({
  initialItems,
}: {
  initialItems: GalleryItem[];
}) {
  const [page, setPage] = useState(1);
  const [loadedItems, setLoadedItems] = useState<GalleryItem[]>(
    initialItems.slice(0, ITEMS_PER_PAGE),
  );
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const galleryQuery = useGalleryItemsQuery({
    page,
    limit: ITEMS_PER_PAGE,
    visible: true,
  });
  const pagination = galleryQuery.data?.pagination;
  const hasMoreItems = Boolean(pagination?.hasNextPage);
  const visibleItems = loadedItems;

  useEffect(() => {
    if (!galleryQuery.data) {
      return;
    }

    queueMicrotask(() => {
      setLoadedItems((currentItems) => {
        if (page === 1) {
          return galleryQuery.data.items;
        }

        const existingIds = new Set(currentItems.map((item) => item.id));
        const nextItems = galleryQuery.data.items.filter(
          (item) => !existingIds.has(item.id),
        );

        return [...currentItems, ...nextItems];
      });
    });
  }, [galleryQuery.data, page]);

  useEffect(() => {
    const sentinel = loadMoreRef.current;

    if (
      !sentinel ||
      !hasMoreItems ||
      galleryQuery.isFetching ||
      galleryQuery.isError ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();
        setPage((currentPage) => currentPage + 1);
      },
      { rootMargin: "480px 0px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [galleryQuery.isError, galleryQuery.isFetching, hasMoreItems]);

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden pb-24 pt-nav-h">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-64 h-96 w-96 rounded-full bg-gold-500/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-[42rem] h-96 w-96 rounded-full bg-green-500/[0.07] blur-[110px]"
      />

      <section className="relative mx-auto w-full max-w-container px-container-x py-14 sm:py-20 lg:py-24">
        <header className="mb-10 grid gap-5 md:mb-12 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.55fr)] md:items-end">
          <div>
            <p className="text-lg font-semibold text-gold-500 sm:text-xl">
              Gallery / <span className="text-green-500">Àwọn àwòrán</span>
            </p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
              Photo Gallery
            </h1>
          </div>
          <p className="max-w-md text-base font-medium leading-8 text-white/70 md:justify-self-end md:pb-1 md:text-right sm:text-lg">
            Real moments from our tables, celebrations, and the people we serve.
          </p>
        </header>

        {galleryQuery.isError && visibleItems.length === 0 && !galleryQuery.data ? (
          <ErrorStateCard
            description="We could not load the gallery. Refresh and try again."
            isRefreshing={galleryQuery.isFetching}
            onRefresh={() => void galleryQuery.refetch()}
          />
        ) : galleryQuery.isLoading && visibleItems.length === 0 ? (
          <GallerySkeletonGrid />
        ) : visibleItems.length === 0 ? (
          <EmptyStateCard
            title="No gallery items yet"
            description="Please check back soon for Abirikky event moments."
          />
        ) : (
          <>
            {visibleItems.length > 0 ? (
              <div className="relative z-raised mb-3 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                {visibleItems.slice(0, 2).map((item, index) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    isMasonry={false}
                    className={`min-h-[18rem] md:h-[clamp(22rem,34vw,30rem)] ${
                      index === 0 && visibleItems.length > 1
                        ? "md:col-span-2"
                        : index === 0
                          ? "md:col-span-3"
                          : "md:col-span-1"
                    }`}
                    delay={index * 0.04}
                  />
                ))}
              </div>
            ) : null}

            {visibleItems.length > 2 ? (
              <div className="relative z-raised columns-2 gap-3 md:columns-3 md:gap-4">
                <AnimatePresence initial={false}>
                  {visibleItems.slice(2).map((item, index) => (
                    <GalleryCard
                      key={item.id}
                      item={item}
                      isMasonry
                      className={shapeClasses[item.shape]}
                      delay={Math.min(index * 0.025, 0.18)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : null}
          </>
        )}

        {visibleItems.length > 0 ? (
          <div
            ref={loadMoreRef}
            className="relative z-raised flex min-h-20 items-center justify-center pt-5"
          >
            {galleryQuery.isFetching ? (
              <div
                role="status"
                className="flex items-center gap-2 text-sm font-medium text-white/55"
              >
                <span className="sr-only">Loading more gallery images</span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 animate-pulse rounded-full bg-gold-500"
                />
                <span
                  aria-hidden="true"
                  className="h-2 w-2 animate-pulse rounded-full bg-gold-500 [animation-delay:150ms]"
                />
                <span
                  aria-hidden="true"
                  className="h-2 w-2 animate-pulse rounded-full bg-gold-500 [animation-delay:300ms]"
                />
              </div>
            ) : galleryQuery.isError ? (
              <button
                type="button"
                onClick={() => void galleryQuery.refetch()}
                className="text-sm font-semibold text-gold-400 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-300"
              >
                Retry loading gallery images
              </button>
            ) : !hasMoreItems ? (
              <p className="text-sm font-medium text-white/45">
                You&apos;re all caught up.
              </p>
            ) : null}
          </div>
        ) : null}
      </section>

    </main>
  );
}

function GalleryCard({
  item,
  className,
  isMasonry,
  delay = 0,
}: {
  item: GalleryItem;
  className: string;
  isMasonry: boolean;
  delay?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.99 }}
      transition={{
        duration: 0.36,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
      className={`group relative isolate inline-block w-full break-inside-avoid overflow-hidden rounded-xl bg-white/[0.04] text-left shadow-xl ${
        isMasonry ? "mb-3 md:mb-4" : "mb-0"
      } ${className}`}
    >
      <GalleryMedia item={item} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/10 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white sm:p-5">
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold-300/90">
            Abirikky / Moments
          </p>
          <h2 className="mt-1.5 text-base font-bold text-white sm:text-lg">
            {item.title}
          </h2>
        </div>
        <Image
          src="/logoMark.webp"
          alt=""
          aria-hidden="true"
          width={32}
          height={32}
          className="mb-0.5 h-7 w-7 shrink-0 object-contain drop-shadow-[0_0_8px_rgba(210,163,41,0.35)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
        />
      </div>
    </motion.article>
  );
}

function GalleryMedia({ item }: { item: GalleryItem }) {
  const media = item.media;

  if (!media?.url) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/15 via-white/[0.04] to-charcoal-900/40">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/40 bg-charcoal-900/45 text-gold-300">
          <ImageIcon aria-hidden="true" className="h-8 w-8" strokeWidth={2} />
        </div>
      </div>
    );
  }

  if (media.type === "video") {
    return (
      <video
        src={media.url}
        controls
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 z-10 h-full w-full object-cover"
      />
    );
  }

  return (
    <ResilientImage
      src={media.url}
      alt={media.alt ?? item.title}
      fill
      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

function GallerySkeletonGrid() {
  return (
    <div className="relative z-raised columns-2 gap-3 md:columns-3 md:gap-4">
      {Array.from({ length: ITEMS_PER_PAGE }, (_, index) => (
        <div
          key={index}
          className={`mb-3 break-inside-avoid rounded-xl bg-white/[0.07] md:mb-4 ${
            index % 3 === 0
              ? "aspect-[4/5]"
              : index % 2 === 0
                ? "aspect-[5/3]"
                : "aspect-square"
          }`}
        />
      ))}
    </div>
  );
}
