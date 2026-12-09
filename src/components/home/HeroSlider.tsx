"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/hero/image.png",
    alt: "ORVIBO ArtisBox Play Bluetooth decor speaker for the home",
    label: "Smart home audio",
  },
  {
    src: "/hero/watch.avif",
    alt: "Smart watch",
    label: "Wearable tech",
  },
  {
    src: "/hero/wate%20purifier.avif",
    alt: "Water purifier",
    label: "Home essentials",
  },
  {
    src: "/hero/pet-feeder.png",
    alt: "Tuya app-controlled smart pet feeder with an HD camera",
    label: "Smart pet care",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const activeSlide = slides[activeIndex];
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section
      aria-label="Featured products"
      aria-roledescription="carousel"
      className="flex w-full flex-1 flex-col justify-center"
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsFocused(false);
        }
      }}
      onFocusCapture={(event) => {
        setIsFocused(
          event.target instanceof HTMLElement &&
            event.target.matches(":focus-visible"),
        );
      }}
      onKeyDownCapture={() => setIsFocused(true)}
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover)").matches) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDownCapture={() => setIsFocused(false)}
      role="region"
    >
      <div className="relative aspect-[2/1] overflow-hidden bg-[#f7f8fa] xl:aspect-auto xl:h-[min(65vh,620px)] xl:min-h-[420px]">
        <div
          aria-label={`${activeIndex + 1} of ${slides.length}: ${activeSlide.label}`}
          aria-roledescription="slide"
          className="absolute inset-0"
          role="group"
        >
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover"
          />
        </div>

        <p
          aria-live="polite"
          className="absolute bottom-4 left-4 max-w-[48%] truncate rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#17253d] shadow-sm sm:bottom-6 sm:left-8 sm:px-4 sm:py-2 sm:text-[13px]"
        >
          {activeSlide.label}
        </p>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={showPrevious}
          className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/90 text-[#17253d] shadow-lg backdrop-blur transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f] sm:left-6 sm:size-11"
        >
          <ChevronLeft aria-hidden="true" className="size-4 sm:size-5" />
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={showNext}
          className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/90 text-[#17253d] shadow-lg backdrop-blur transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f] sm:right-6 sm:size-11"
        >
          <ChevronRight aria-hidden="true" className="size-4 sm:size-5" />
        </button>

      </div>
    </section>
  );
}
