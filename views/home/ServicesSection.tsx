"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { homeServices, type HomeService } from "@/constants/serviceData";

const serviceStepCount = Math.max(1, homeServices.length - 1);
const finalServiceHold = 0.75;
const serviceTimelineDuration = serviceStepCount + finalServiceHold;

function getContactHref(service: HomeService) {
  const params = new URLSearchParams();
  params.set("service", service.contactService);
  params.set("message", service.contactMessage);
  return "/contact?" + params.toString();
}

export function ServicesSection() {
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const activeServiceIndexRef = useRef(0);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const updateActiveService = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(index, homeServices.length - 1));
    const previousIndex = activeServiceIndexRef.current;

    if (nextIndex === previousIndex) {
      return;
    }

    activeServiceIndexRef.current = nextIndex;
    setActiveServiceIndex(nextIndex);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const desktopStage = desktopStageRef.current;
    const mobileList = mobileListRef.current;

    if (!desktopStage || !mobileList) {
      return;
    }

    const media = gsap.matchMedia();

    media.add("(min-width: 1024px)", () => {
      const slides = Array.from(
        desktopStage.querySelectorAll<HTMLElement>("[data-desktop-service]"),
      );

      if (slides.length === 0) {
        return;
      }

      gsap.set(slides, { autoAlpha: 0, y: 48 });
      const firstSlide = slides[0];
      const navHeight =
        document.querySelector("header")?.getBoundingClientRect().height || 72;
      const snapPoints = Array.from(
        { length: serviceStepCount + 1 },
        (_, index) => index / serviceTimelineDuration,
      );
      snapPoints.push(1);

      const getActiveIndex = (progress: number) =>
        Math.min(
          serviceStepCount,
          Math.round(progress * serviceTimelineDuration),
        );

      if (firstSlide) {
        gsap.set(firstSlide, { autoAlpha: 1, y: 0 });
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: desktopStage,
          start: () => `top top+=${navHeight}`,
          end: () =>
            "+=" +
            Math.max(
              (window.innerHeight - navHeight) * serviceTimelineDuration * 0.72,
              serviceTimelineDuration * 320,
            ),
          pin: true,
          scrub: 0.35,
          snap: {
            snapTo: ScrollTrigger.snapDirectional(snapPoints),
            delay: 0.04,
            duration: { min: 0.18, max: 0.42 },
            ease: "power1.inOut",
          },
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateActiveService(getActiveIndex(self.progress)),
          onRefresh: (self) => updateActiveService(getActiveIndex(self.progress)),
        },
      });

      for (let index = 0; index < serviceStepCount; index += 1) {
        const currentSlide = slides[index];
        const nextSlide = slides[index + 1];

        if (!currentSlide || !nextSlide) {
          continue;
        }

        const transitionStart = index + 0.45;

        timeline.to(
          currentSlide,
          {
            autoAlpha: 0,
            y: -48,
            duration: 0.55,
            ease: "none",
          },
          transitionStart,
        );
        timeline.fromTo(
          nextSlide,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "none",
          },
          transitionStart,
        );
      }

      const holdProgress = { value: 0 };
      timeline.to(
        holdProgress,
        { value: 1, duration: finalServiceHold, ease: "none" },
        serviceStepCount,
      );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    media.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const rows = Array.from(
          mobileList.querySelectorAll<HTMLElement>("[data-mobile-service]"),
        );
        const tweens: gsap.core.Tween[] = [];

        rows.forEach((row, index) => {
          const copy = row.querySelector<HTMLElement>("[data-service-copy]");
          const art = row.querySelector<HTMLElement>("[data-service-art]");

          if (!copy || !art) {
            return;
          }

          const copyOffset = index % 2 === 0 ? -34 : 34;
          const trigger = {
            trigger: row,
            start: "top 84%",
            toggleActions: "play none none reverse",
          };

          tweens.push(
            gsap.fromTo(
              copy,
              { autoAlpha: 0, x: copyOffset },
              {
                autoAlpha: 1,
                x: 0,
                duration: 0.62,
                ease: "power2.out",
                scrollTrigger: trigger,
              },
            ),
            gsap.fromTo(
              art,
              { autoAlpha: 0, x: -copyOffset },
              {
                autoAlpha: 1,
                x: 0,
                duration: 0.62,
                delay: 0.06,
                ease: "power2.out",
                scrollTrigger: { ...trigger },
              },
            ),
          );
        });

        return () => {
          tweens.forEach((tween) => {
            tween.scrollTrigger?.kill();
            tween.kill();
          });
        };
      },
    );

    return () => media.revert();
  }, [updateActiveService]);

  return (
    <section id="services" className="relative z-base overflow-visible">
      <div className="relative px-container-x pb-16 pt-28 lg:hidden">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-32 h-64 w-64 rounded-full bg-gold-500/[0.07] blur-[90px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1/3 left-0 h-56 w-56 rounded-full bg-green-500/[0.06] blur-[90px]"
        />

        <div className="relative z-raised mx-auto w-full max-w-container">
          <p className="text-lg font-semibold text-gold-500 sm:text-xl">
            Services / <span className="text-green-500">awọn iṣẹ</span>
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-[2.8rem] font-bold leading-[1.05] text-white sm:text-[4rem]">
            Catering made for{" "}
            <span className="text-green-500">every gathering</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm font-medium leading-7 text-white/70 sm:text-lg sm:leading-8">
            Nigerian favourites, thoughtful service, and a menu shaped around
            the people you are bringing together.
          </p>
        </div>

        <div
          ref={mobileListRef}
          className="relative z-raised mx-auto mt-8 w-full max-w-container"
        >
          {homeServices.map((service, index) => {
            const copy = (
              <div
                data-service-copy
                className="min-w-0 py-3"
              >
                <h3 className="mt-2 font-display text-xl font-bold leading-tight text-white sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-xs font-medium leading-6 text-white/70 sm:text-sm">
                  {service.description}
                </p>
                <Link
                  href={getContactHref(service)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-green-500 transition-colors duration-200 hover:text-gold-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500 sm:text-sm"
                >
                  Ask about this service
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
            const artwork = (
              <div
                data-service-art
                className="relative isolate aspect-[4/5] min-w-0"
              >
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
                  sizes="(min-width: 640px) 45vw, 46vw"
                  className="object-contain drop-shadow-xl"
                />
              </div>
            );

            return (
              <article
                key={service.id}
                data-mobile-service
                className="grid grid-cols-2 items-center gap-2 py-7 sm:gap-6 sm:py-9"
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

      <div
        ref={desktopStageRef}
        className="relative isolate hidden h-[calc(100svh-4.5rem)] overflow-visible lg:block"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-[12%] h-[38rem] w-[38rem] rounded-full bg-gold-500/[0.08] blur-[110px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-[8%] h-[28rem] w-[28rem] rounded-full bg-green-500/[0.07] blur-[100px]"
        />

        <div className="relative mx-auto flex h-full w-full max-w-container flex-col px-container-x py-4 xl:py-5">
          <header className="relative z-raised max-w-5xl">
            <div>
              <p className="text-sm font-semibold text-gold-500 sm:text-base">
                Services / <span className="text-green-500">awọn iṣẹ</span>
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.25rem,7svh,3.25rem)] font-bold leading-[1.02] text-white">
                Catering made for{" "}
                <span className="text-green-500">every gathering</span>
              </h2>
              <p className="mt-2 max-w-5xl text-sm font-medium leading-5 text-white/65">
                Nigerian favourites, thoughtful service, and a menu shaped
                around the people you are bringing together.
              </p>
            </div>
          </header>

          <div className="relative z-raised min-h-0 flex-1">
            {homeServices.map((service, index) => (
              <article
                key={service.id}
                data-desktop-service
                aria-hidden={activeServiceIndex !== index}
                className={
                  "absolute inset-0 grid min-h-0 items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] xl:gap-16 " +
                  (index === 0 ? "visible opacity-100" : "invisible opacity-0")
                }
              >
                <div className="max-w-xl">
                  <h3 className="font-display text-[clamp(2rem,7svh,4rem)] font-bold leading-[1.02] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base font-medium leading-6 text-white/70">
                    {service.description}
                  </p>
                  <Link
                    href={getContactHref(service)}
                    className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-green-500/10 px-4 py-2.5 text-xs font-extrabold text-green-500 transition-colors duration-200 hover:bg-green-500/20 hover:text-gold-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500 sm:text-sm"
                  >
                    Ask about {service.title}
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div
                  data-service-art
                  className="relative flex h-[min(48svh,38rem)] min-h-0 max-h-[38rem] w-full items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[10%] rounded-full bg-gold-500/[0.15] blur-[85px]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[8%] right-[8%] h-1/2 w-1/2 rounded-full bg-green-500/[0.12] blur-[80px]"
                  />
                  {Math.abs(index - activeServiceIndex) <= 1 ? (
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 720px, 54vw"
                      className="object-contain drop-shadow-2xl"
                      loading="lazy"
                    />
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
