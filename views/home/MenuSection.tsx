"use client";

import { LayoutGroup, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import {
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { BasketQuantityControl } from "@/components/basket/BasketQuantityControl";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { EmptyStateCard } from "@/components/ui/EmptyStateCard";
import { ErrorStateCard } from "@/components/ui/ErrorStateCard";
import { menuBadges, type MenuBadge, type MenuCardItem, type MenuCategory } from "@/constants/menuData";
import {
  useMenuCategoriesQuery,
  useMenuSectionItemsQuery,
} from "@/hooks/useMenuQueries";
import {
  normalizeWhatsAppPhone,
  WHATSAPP_ORDER_PHONE,
} from "@/utils/whatsappOrder";

function getWhatsAppOrderHref(item: MenuCardItem) {
  const phone = normalizeWhatsAppPhone(WHATSAPP_ORDER_PHONE);
  const message = `Hello Abirikky, I would like to order ${item.name} from the ${item.category} menu. Please share today's portion options and availability.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function getMenuDescription(item: MenuCardItem) {
  if (item.description) {
    return item.description;
  }

  const categoryDescriptions: Record<string, string> = {
    Rice: "A generous Nigerian rice favourite, prepared fresh with Abirikky care.",
    Swallow: "A comforting Nigerian staple, ready to pair with your favourite soup.",
    Intercontinental: "A satisfying classic, made fresh for your next meal.",
    Soups: "A hearty Nigerian soup, prepared for a proper, comforting meal.",
    Protein: "A richly seasoned favourite, prepared fresh for your table.",
    Others: "A tasty extra to round out your meal or sharing spread.",
  };

  return categoryDescriptions[item.category] ?? "Prepared fresh with care for your table.";
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const categoryRailRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const dragStartRef = useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null);
  const hasDraggedRef = useRef(false);
  const menuQuery = useMenuSectionItemsQuery({ limit: 15, category: activeCategory });
  const categoriesQuery = useMenuCategoriesQuery();
  const badges = categoriesQuery.data ?? menuBadges;
  const activeItems = useMemo(() => menuQuery.data ?? [], [menuQuery.data]);
  const resolvedActiveIndex = Math.min(activeIndex, Math.max(0, activeItems.length - 1));
  const isAtStart = resolvedActiveIndex === 0;
  const isAtEnd = resolvedActiveIndex >= activeItems.length - 1;

  const handleCategoryChange = (category: MenuCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
    carouselRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const scrollToSlide = (requestedIndex: number) => {
    const nextIndex = Math.max(0, Math.min(requestedIndex, activeItems.length - 1));

    const carousel = carouselRef.current;
    const slide = slideRefs.current[nextIndex];

    if (!carousel || !slide) {
      return;
    }

    const carouselBounds = carousel.getBoundingClientRect();
    const slideBounds = slide.getBoundingClientRect();
    const targetLeft =
      carousel.scrollLeft +
      slideBounds.left -
      carouselBounds.left -
      (carousel.clientWidth - slideBounds.width) / 2;

    carousel.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  const handlePrevious = () => scrollToSlide(resolvedActiveIndex - 1);
  const handleNext = () => scrollToSlide(resolvedActiveIndex + 1);

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    const carouselCenter =
      carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) {
        return;
      }

      const bounds = slide.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - carouselCenter);

      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    setActiveIndex((current) => (current === nearestIndex ? current : nearestIndex));
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      (event.target instanceof HTMLElement && event.target.closest("button, a"))
    ) {
      return;
    }

    dragStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
    };
    hasDraggedRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const dragStart = dragStartRef.current;

    if (!dragStart || dragStart.pointerId !== event.pointerId) {
      return;
    }

    const distance = event.clientX - dragStart.x;

    if (Math.abs(distance) > 5) {
      hasDraggedRef.current = true;
      event.preventDefault();
      event.currentTarget.scrollLeft = dragStart.scrollLeft - distance;
    }
  };

  const handlePointerEnd = () => {
    dragStartRef.current = null;

    if (hasDraggedRef.current) {
      window.setTimeout(() => {
        hasDraggedRef.current = false;
      }, 0);
    }
  };

  const handleTrackClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!hasDraggedRef.current) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    hasDraggedRef.current = false;
  };

  const centerCategoryTab = (button: HTMLButtonElement) => {
    const rail = categoryRailRef.current;

    if (!rail) {
      return;
    }

    const railBounds = rail.getBoundingClientRect();
    const buttonBounds = button.getBoundingClientRect();
    const targetLeft =
      rail.scrollLeft +
      buttonBounds.left -
      railBounds.left -
      (rail.clientWidth - buttonBounds.width) / 2;

    rail.scrollTo({
      left: Math.max(0, Math.min(targetLeft, rail.scrollWidth - rail.clientWidth)),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="menu"
      className="relative isolate w-full overflow-hidden bg-charcoal-900 py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-gold-500/[0.08] blur-[100px]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-green-500/[0.06] blur-[110px]" />
        <span className="absolute left-5 top-5 select-none font-display text-[7rem] font-bold leading-none text-gold-300/[0.04] [writing-mode:vertical-rl] sm:left-12 sm:text-[9rem]">
          owambe
        </span>
        <span className="absolute bottom-5 right-4 select-none font-display text-[7rem] font-bold leading-none text-gold-300/[0.04] [writing-mode:vertical-rl] sm:right-12 sm:text-[9rem]">
          o dun
        </span>
      </div>

      <div className="relative z-raised mx-auto w-full max-w-container px-container-x">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-400">
              Abirikky favourites · Owambe style
            </p>
            <h2 className="mt-3 font-display text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Our Menu
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-white/65 sm:text-base sm:leading-8">
              Find a favourite, add it to your basket, or start an order with us
              on WhatsApp.
            </p>
          </div>
        </header>

        <LayoutGroup id="home-menu-categories">
        <div
          ref={categoryRailRef}
          role="group"
          aria-label="Filter menu by category"
          className="mt-8 flex max-w-full gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {badges.map((badge: MenuBadge) => {
            const categoryValue =
              badge.slug ?? (badge.label.toLowerCase() === "all" ? "all" : badge.label);
            const isActive = categoryValue === activeCategory;

            return (
              <motion.button
                key={categoryValue}
                type="button"
                aria-pressed={isActive}
                onClick={(event) => {
                  handleCategoryChange(categoryValue);
                  centerCategoryTab(event.currentTarget);
                }}
                className={`relative isolate inline-flex min-h-11 shrink-0 items-center justify-center rounded-none px-4 text-sm font-bold transition-colors duration-200 sm:px-5 ${
                  isActive
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="home-menu-category-indicator"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 340, damping: 32, mass: 0.8 }}
                    className="absolute inset-0 -z-10 border border-gold-500/35 bg-black shadow-lg shadow-black/25"
                  />
                ) : null}
                <span className="relative">{badge.label}</span>
              </motion.button>
            );
          })}
        </div>
        </LayoutGroup>

        {menuQuery.isError ? (
          <ErrorStateCard
            description="We could not load the featured menu. Refresh and try again."
            isRefreshing={menuQuery.isFetching}
            onRefresh={() => void menuQuery.refetch()}
          />
        ) : menuQuery.isLoading ? (
          <div className="mx-auto mt-12 grid min-h-[32rem] max-w-6xl animate-pulse grid-cols-1 gap-8 rounded-2xl bg-white/[0.035] p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div className="h-64 rounded-xl bg-white/[0.06] sm:h-80" />
            <div className="space-y-5">
              <div className="h-4 w-28 rounded bg-white/[0.08]" />
              <div className="h-14 w-3/4 rounded bg-white/[0.08]" />
              <div className="h-20 rounded bg-white/[0.06]" />
              <div className="h-12 w-1/2 rounded bg-white/[0.08]" />
            </div>
          </div>
        ) : activeItems.length === 0 ? (
          <EmptyStateCard
            title="No menu items yet"
            description="Please check back soon for fresh Abirikky dishes."
          />
        ) : (
          <>
            <div className="relative left-1/2 mt-8 w-screen -translate-x-1/2 lg:mt-5">
              <div
              key={activeCategory}
              ref={carouselRef}
              className="relative flex h-[42rem] w-full snap-x snap-mandatory items-center gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth px-[8vw] select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:h-[45rem] lg:h-[min(72svh,42rem)] lg:min-h-[34rem] lg:cursor-grab lg:active:cursor-grabbing lg:gap-6 lg:px-[max(4vw,calc(50vw-36rem))]"
              role="region"
              aria-label="Featured menu items"
              onScroll={handleCarouselScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onClickCapture={handleTrackClickCapture}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  handlePrevious();
                } else if (event.key === "ArrowRight") {
                  handleNext();
                }
              }}
            >
              {activeItems.map((item, index) => (
                <HomeMenuSlide
                  key={item.id}
                  item={item}
                  isActive={index === resolvedActiveIndex}
                  slideRef={(node) => {
                    slideRefs.current[index] = node;
                  }}
                  onSelect={() => scrollToSlide(index)}
                />
              ))}
              </div>

              <button
                type="button"
                aria-label="Previous menu item"
                onClick={handlePrevious}
                disabled={isAtStart}
                className="absolute left-2 top-[10.125rem] z-dropdown flex h-11 w-11 items-center justify-center bg-transparent text-white/70 transition-colors hover:text-gold-300 focus-visible:text-gold-300 disabled:pointer-events-none disabled:opacity-30 sm:left-4 sm:top-[13.125rem] lg:left-4 lg:top-1/2 lg:-translate-y-1/2"
              >
                <ChevronLeft aria-hidden="true" className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next menu item"
                onClick={handleNext}
                disabled={isAtEnd}
                className="absolute right-2 top-[10.125rem] z-dropdown flex h-11 w-11 items-center justify-center bg-transparent text-white/70 transition-colors hover:text-gold-300 focus-visible:text-gold-300 disabled:pointer-events-none disabled:opacity-30 sm:right-4 sm:top-[13.125rem] lg:right-4 lg:top-1/2 lg:-translate-y-1/2"
              >
                <ChevronRight aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>

          </>
        )}
      </div>
    </section>
  );
}

function HomeMenuSlide({
  item,
  isActive,
  slideRef,
  onSelect,
}: {
  item: MenuCardItem;
  isActive: boolean;
  slideRef: (node: HTMLElement | null) => void;
  onSelect: () => void;
}) {
  const imageRef = useRef<HTMLDivElement | null>(null);

  return (
    <motion.article
      ref={slideRef}
      initial={false}
      animate={{ opacity: isActive ? 1 : 0.54, scale: isActive ? 1 : 0.97 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-[36rem] w-[84vw] shrink-0 snap-center flex-col items-stretch lg:h-full lg:w-[min(90vw,72rem)] lg:flex-row lg:items-center"
      onClick={isActive ? undefined : onSelect}
      role={isActive ? "article" : "button"}
      aria-label={isActive ? item.name : `Show ${item.name}`}
      aria-current={isActive ? "true" : undefined}
      tabIndex={isActive ? -1 : 0}
      onKeyDown={(event) => {
        if (!isActive && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onSelect?.();
        }
      }}
    >
      <div className="relative flex h-[17rem] shrink-0 items-center justify-center sm:h-[20rem] lg:h-full lg:w-[56%]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] top-[20%] h-[62%] w-[82%] rounded-md bg-gold-500 shadow-xl shadow-gold-500/15"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[18%] top-[18%] h-2/3 w-2/3 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div
          ref={imageRef}
          className="relative z-raised h-[92%] w-[92%] sm:h-full sm:w-[88%]"
        >
          <ResilientImage
            src={item.image}
            alt={item.imageAlt ?? item.name}
            fill
            priority={isActive}
            loading={isActive ? undefined : "lazy"}
            sizes="(min-width: 1024px) 52vw, 84vw"
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!isActive}
        inert={!isActive}
        className={`flex min-h-0 flex-1 flex-col justify-center px-4 pb-16 sm:px-7 sm:pb-16 lg:w-[44%] lg:px-8 lg:pb-8 xl:px-12 ${
          isActive ? "" : "pointer-events-none select-none"
        }`}
      >
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">
          {item.category}
        </p>
        <h3 className="mt-3 font-display text-3xl font-bold leading-[1.05] text-white sm:text-4xl lg:text-[clamp(2.75rem,4.3vw,4.5rem)]">
          {item.name}
        </h3>
        <p className="mt-4 max-w-lg text-sm font-medium leading-6 text-white/65 sm:text-base sm:leading-7">
          {getMenuDescription(item)}
        </p>
        <p className="mt-3 text-xs font-semibold text-white/45">
          Message us to ask about portions and availability.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <a
            href={getWhatsAppOrderHref(item)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-green-500 px-4 py-3 text-sm font-extrabold text-white transition-colors duration-200 hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-300"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Order on WhatsApp
          </a>
          <BasketQuantityControl
            item={item}
            flySourceRef={imageRef}
            buttonClassName="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-white/[0.06] px-4 py-3 text-sm font-extrabold text-white transition-colors duration-200 hover:border-gold-400/70 hover:bg-white/10"
          />
        </div>
      </motion.div>
    </motion.article>
  );
}
