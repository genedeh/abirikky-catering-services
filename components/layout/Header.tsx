"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { HeaderBasketButton } from "@/components/basket/HeaderBasketButton";
import { CartDrawer } from "@/components/cart/CartDrawer";

const navigationItems = [
  { label: "Menu", href: "/#menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isOnGoldSection, setIsOnGoldSection] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();
  const resolvedNavigationItems = navigationItems.map((item) =>
    item.label === "Menu"
      ? { ...item, href: pathname === "/" ? "#menu" : "/#menu" }
      : item,
  );

  const isNavItemActive = (href: string) => {
    if (href === "/gallery") {
      return pathname === "/gallery";
    }

    if (href === "/#menu" || href === "#menu") {
      return pathname === "/";
    }

    if (href === "/blog") {
      return pathname === "/blog" || pathname.startsWith("/blog/");
    }

    if (href === "/contact") {
      return pathname === "/contact";
    }

    return false;
  };

  useEffect(() => {
    queueMicrotask(() => setIsMounted(true));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 12);
      const isOnGoldSection = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-theme='gold']"),
      ).some((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= 80 && bounds.bottom >= 80;
      });

      setIsOnGoldSection(isOnGoldSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const drawerElement = drawerRef.current;
    const menuToggle = menuToggleRef.current;
    closeMenuButtonRef.current?.focus();

    const handleDrawerKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerElement) {
        return;
      }

      const focusableElements = Array.from(
        drawerElement.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    window.addEventListener("keydown", handleDrawerKeyDown);
    return () => {
      window.removeEventListener("keydown", handleDrawerKeyDown);
      menuToggle?.focus();
    };
  }, [isDrawerOpen]);

  const drawer = (
    <div
      aria-hidden={!isDrawerOpen}
      inert={!isDrawerOpen}
      className={`fixed inset-0 z-[10001] transition-opacity duration-300 ease-out-exp lg:hidden ${
        isDrawerOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={() => setIsDrawerOpen(false)}
        className="absolute inset-0 bg-charcoal-900/55 backdrop-blur-md"
      />

      <aside
        id="mobile-navigation"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`absolute right-0 top-0 flex h-full w-[min(21rem,86vw)] flex-col bg-charcoal-900/95 px-6 py-6 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out-exp ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Image
            src="/logoFull.webp"
            alt="Abirikky"
            width={180}
            height={64}
            priority
            className="h-auto w-32"
          />

          <button
            ref={closeMenuButtonRef}
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsDrawerOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="mt-12 flex flex-col gap-6 text-xl font-semibold"
        >
          {resolvedNavigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isNavItemActive(item.href) ? "page" : undefined}
              onClick={() => setIsDrawerOpen(false)}
              className={
                isNavItemActive(item.href)
                  ? "text-gold-500"
                  : "text-white/85 transition-colors duration-200 hover:text-gold-500"
              }
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setIsDrawerOpen(false)}
            className="mt-4 min-w-44 rounded-md border-2 border-green-500 px-7 py-3 text-center text-green-500 transition-colors duration-200 hover:border-gold-500 hover:text-gold-500"
          >
            Contact us
          </Link>
        </nav>
      </aside>
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[10000] border-b border-transparent transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out motion-reduce:transition-none ${
        isOnGoldSection
          ? "bg-gold-500/45 shadow-sm backdrop-blur-md"
          : hasScrolled
          ? "bg-charcoal-900/35 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex h-nav-h w-full max-w-container items-center justify-between px-container-x lg:-left-[30px]">
        <Link
          href="/"
          aria-label="Abirikky home"
          className="relative isolate inline-flex shrink-0 items-center"
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-x-3 -inset-y-2 rounded-lg border-2 transition-all duration-500 ease-out motion-reduce:transition-none ${
              isOnGoldSection
                ? "scale-100 border-charcoal-900 bg-charcoal-900 opacity-100 shadow-lg ring-2 ring-charcoal-900/25"
                : "scale-95 border-transparent bg-transparent opacity-0 shadow-none ring-0"
            }`}
          />
          <Image
            src="/logoFull.webp"
            alt="Abirikky"
            width={180}
            height={64}
            priority
            className="relative z-10 h-auto w-32 sm:w-40 lg:w-44"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-base font-medium lg:flex"
        >
          {resolvedNavigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isNavItemActive(item.href) ? "page" : undefined}
              className={`transition-colors duration-300 motion-reduce:transition-none ${
                isNavItemActive(item.href)
                  ? `font-bold ${isOnGoldSection ? "text-charcoal-900" : "text-gold-500"}`
                  : isOnGoldSection
                  ? "text-charcoal-800/90 hover:text-charcoal-900"
                  : "text-white/85 hover:text-gold-500"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="min-w-36 rounded-md border-2 border-green-500 px-7 py-2 text-center text-green-500 transition-colors duration-200 hover:border-gold-500 hover:text-gold-500"
          >
            Contact us
          </Link>

          <HeaderBasketButton
            badgeTone={isOnGoldSection ? "green" : "gold"}
            onOpenCart={() => setIsCartDrawerOpen(true)}
          />
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <HeaderBasketButton
            badgeTone={isOnGoldSection ? "green" : "gold"}
            onOpenCart={() => setIsCartDrawerOpen(true)}
          />

          <button
            ref={menuToggleRef}
            type="button"
            aria-label="Open navigation menu"
            aria-controls="mobile-navigation"
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen(true)}
            className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-300 motion-reduce:transition-none ${
              isOnGoldSection
                ? "border-charcoal-900/20 bg-charcoal-900/10 text-charcoal-900 hover:bg-charcoal-900/15"
                : "border-white/15 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
      </div>

      {isMounted ? createPortal(drawer, document.body) : null}
      {isMounted
        ? createPortal(
            <CartDrawer
              isOpen={isCartDrawerOpen}
              onClose={() => setIsCartDrawerOpen(false)}
            />,
            document.body,
          )
        : null}
    </header>
  );
}
