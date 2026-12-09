"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";

const exploreLabels: Record<string, string> = {
  "Office Equipment": "Explore office tech",
  "Server & Network": "Explore networking",
  "UPS & Power Backup": "Explore backup power",
  "Gadget & Entertainment": "Explore gadgets",
  "Personal Computer": "Explore computers",
  "PC Component": "Explore components",
  "Smart Home & Office Solution": "Explore smart home",
  "Security System": "Explore security",
};

function getScrollStep(carousel: HTMLDivElement) {
  const firstCard = carousel.firstElementChild;
  if (!(firstCard instanceof HTMLElement)) return 0;

  const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;
  return firstCard.getBoundingClientRect().width + gap;
}

export default function CategorySection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let direction: -1 | 1 = 1;
    const intervalId = window.setInterval(() => {
      const carousel = carouselRef.current;
      const section = carousel?.closest("section");
      const activeElement = document.activeElement;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const isKeyboardFocused =
        activeElement instanceof HTMLElement &&
        section?.contains(activeElement) &&
        activeElement.matches(":focus-visible");
      if (
        !carousel ||
        !section ||
        (window.matchMedia("(hover: hover)").matches &&
          section.matches(":hover")) ||
        isKeyboardFocused ||
        document.visibilityState !== "visible"
      ) {
        return;
      }

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      const scrollStep = getScrollStep(carousel);
      if (maxScroll <= 0 || scrollStep <= 0) return;

      if (carousel.scrollLeft >= maxScroll - 1) direction = -1;
      else if (carousel.scrollLeft <= 1) direction = 1;

      const nextScroll = Math.max(
        0,
        Math.min(maxScroll, carousel.scrollLeft + direction * scrollStep),
      );
      carousel.scrollTo({
        left: nextScroll,
        behavior: prefersReducedMotion ? "instant" : "smooth",
      });
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    if (maxScroll <= 0) return;

    const scrollStep = getScrollStep(carousel);
    if (scrollStep <= 0) return;
    let nextScroll = carousel.scrollLeft + direction * scrollStep;

    if (direction === -1 && carousel.scrollLeft <= 1) {
      nextScroll = maxScroll;
    } else if (direction === 1 && carousel.scrollLeft >= maxScroll - 1) {
      nextScroll = 0;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    carousel.scrollTo({
      left: nextScroll,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="shop-by-category"
      aria-labelledby="category-section-title"
      className="w-full border-t border-[#e8ebf0] bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
              Browse by interest
            </p>
            <h2
              id="category-section-title"
              className="mt-2 text-[30px] font-bold tracking-tight text-[#17253d] sm:text-[36px]"
            >
              Featured categories
            </h2>
            <p className="mt-2 max-w-[540px] text-[14px] leading-6 text-[#64748b]">
              Find the right tech for the way you live and work.
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Previous categories"
              onClick={() => moveCarousel(-1)}
              className="group/previous grid size-9 place-items-center rounded-full border border-[#e5e2ed] bg-white text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
            >
              <ChevronLeft
                aria-hidden="true"
                className="size-4 transition-transform group-hover/previous:-translate-x-0.5"
              />
            </button>
            <button
              type="button"
              aria-label="Next categories"
              onClick={() => moveCarousel(1)}
              className="group/next grid size-9 place-items-center rounded-full border border-[#e5e2ed] bg-white text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
            >
              <ChevronRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover/next:translate-x-0.5"
              />
            </button>
            <Link
              href="/products"
              className="group/all-products ml-2 inline-flex items-center gap-2 text-[12px] font-semibold text-[#ff5a1f] transition-colors hover:text-[#e64a1b] sm:ml-3 sm:text-[13px]"
            >
              All products
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover/all-products:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div
          ref={carouselRef}
          aria-label="Category carousel"
          aria-roledescription="carousel"
          className="scrollbar-hidden mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 sm:mt-8 sm:gap-4"
          role="list"
        >
          {categories.map(({ label, image, imageAlt, subcategories }, index) => (
            <article
              key={label}
              id={`category-${index + 1}`}
              className="group flex w-[148px] shrink-0 snap-start flex-col items-center text-center sm:w-[164px]"
              role="listitem"
            >
              <div className="relative size-[148px] overflow-hidden rounded-full bg-white shadow-[0_3px_14px_rgba(15,23,42,0.12)] ring-1 ring-[#eef0f4] transition-shadow duration-300 group-hover:shadow-[0_7px_20px_rgba(15,23,42,0.18)] sm:size-[164px]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 640px) 148px, 164px"
                  className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 flex min-h-10 items-start justify-center text-[14px] font-bold leading-5 text-[#17253d] sm:text-[15px]">
                {label}
              </h3>
              <p className="mt-1 text-[11px] leading-4 text-[#64748b]">
                {exploreLabels[label] ?? `Explore ${subcategories[0]}`}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
