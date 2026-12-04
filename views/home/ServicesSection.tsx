"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { homeServices, type HomeService } from "@/constants/serviceData";
import {
  normalizeWhatsAppPhone,
  WHATSAPP_ORDER_PHONE,
} from "@/utils/whatsappOrder";

function getWhatsAppHref(service: HomeService) {
  const phone = normalizeWhatsAppPhone(WHATSAPP_ORDER_PHONE);
  return `https://wa.me/${phone}?text=${encodeURIComponent(service.contactMessage)}`;
}

export function ServicesSection() {
  const servicesListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = servicesListRef.current;

    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rows = Array.from(
      list.querySelectorAll<HTMLElement>("[data-service-row]"),
    );

    if (!("IntersectionObserver" in window)) {
      list.dataset.revealReady = "true";
      rows.forEach((row) => row.setAttribute("data-revealed", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    rows.forEach((row) => {
      const bounds = row.getBoundingClientRect();
      const isAlreadyVisible = bounds.top < window.innerHeight && bounds.bottom > 0;

      if (isAlreadyVisible) {
        row.setAttribute("data-revealed", "true");
      } else {
        observer.observe(row);
      }
    });

    list.dataset.revealReady = "true";

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      className="relative z-base overflow-hidden px-container-x pb-16 pt-28 lg:pb-24 lg:pt-32"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-32 h-64 w-64 rounded-full bg-gold-500/[0.07] blur-[90px] lg:h-96 lg:w-96"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/3 left-0 h-56 w-56 rounded-full bg-green-500/[0.06] blur-[90px] lg:h-80 lg:w-80"
      />

      <div className="relative z-raised mx-auto w-full max-w-container">
        <header className="max-w-5xl">
          <p className="text-lg font-semibold text-gold-500 sm:text-xl">
            Services / <span className="text-green-500">awọn iṣẹ</span>
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-[2.8rem] font-bold leading-[1.05] text-white sm:text-[4rem] lg:text-[clamp(3.5rem,6vw,5.5rem)]">
            Catering made for{" "}
            <span className="text-green-500">every gathering</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm font-medium leading-7 text-white/70 sm:text-lg sm:leading-8">
            Nigerian favourites, thoughtful service, and a menu shaped around
            the people you are bringing together.
          </p>
        </header>

        <div ref={servicesListRef} className="service-reveal-list mt-8 lg:mt-4">
          {homeServices.map((service, index) => {
            const copy = (
              <div data-service-copy className="service-reveal-copy min-w-0 py-3 lg:py-8">
                <h3 className="mt-2 font-display text-balance text-xl font-bold leading-[1.3] text-white sm:text-2xl lg:text-[clamp(2.25rem,3.8vw,3.75rem)] lg:leading-[1.3]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-xl text-xs font-medium leading-6 text-white/70 sm:text-sm sm:leading-7 lg:mt-5 lg:text-base lg:leading-7">
                  {service.description}
                </p>
                <Link
                  href={getWhatsAppHref(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-green-500 transition-colors duration-200 hover:text-gold-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500 sm:text-sm lg:mt-6 lg:gap-2"
                >
                  Ask about this service
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                </Link>
              </div>
            );

            const artwork = (
              <div className="service-reveal-artwork relative isolate aspect-[4/5] min-w-0 lg:aspect-auto lg:h-[min(52svh,34rem)] lg:min-h-[24rem]">
                <span
                  aria-hidden="true"
                  className={`service-reveal-backplate pointer-events-none absolute top-[24%] h-[52%] w-[72%] rounded-md bg-gold-500/90 shadow-lg shadow-gold-500/10 ${index % 2 === 0 ? "right-[8%]" : "left-[8%]"}`}
                  style={{ transformOrigin: index % 2 === 0 ? "right center" : "left center" }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[10%] top-[12%] h-3/4 w-3/4 rounded-full bg-gold-500/[0.14] blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[8%] right-[5%] h-1/2 w-1/2 rounded-full bg-green-500/[0.12] blur-3xl"
                />
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 48vw, (min-width: 640px) 45vw, 46vw"
                  className="service-reveal-image object-contain drop-shadow-xl lg:drop-shadow-2xl"
                />
              </div>
            );

            return (
              <article
                key={service.id}
                data-service-row
                className="service-reveal-row grid grid-cols-2 items-center gap-2 border-t border-white/[0.06] py-7 sm:gap-6 sm:py-9 lg:min-h-[min(66svh,42rem)] lg:gap-12 lg:py-10 xl:gap-20"
              >
                {index % 2 === 0 ? (
                  <>
                    {copy}
                    {artwork}
                  </>
                ) : (
                  <>
                    {artwork}
                    {copy}
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        @media (prefers-reduced-motion: no-preference) {
          .service-reveal-copy {
            transition:
              opacity 480ms ease 120ms,
              transform 620ms cubic-bezier(0.22, 1, 0.36, 1) 120ms;
          }

          .service-reveal-backplate {
            transform: scaleX(1);
            transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .service-reveal-image {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            transition:
              opacity 560ms ease 220ms,
              transform 720ms cubic-bezier(0.22, 1, 0.36, 1) 220ms;
          }

          .service-reveal-list[data-reveal-ready="true"]
            .service-reveal-row:not([data-revealed="true"])
            .service-reveal-copy {
            opacity: 0;
            transform: translate3d(0, 16px, 0);
          }

          .service-reveal-list[data-reveal-ready="true"]
            .service-reveal-row:not([data-revealed="true"])
            .service-reveal-backplate {
            transform: scaleX(0);
          }

          .service-reveal-list[data-reveal-ready="true"]
            .service-reveal-row:not([data-revealed="true"])
            .service-reveal-image {
            opacity: 0;
            transform: translate3d(0, 22px, 0) scale(0.97);
          }
        }
      `}</style>
    </section>
  );
}
