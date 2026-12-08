"use client";

import Image from "next/image";
import { useState } from "react";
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
  const activeSlide = slides[activeIndex];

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
      role="region"
    >
      <div className="relative h-[min(65vh,620px)] min-h-[360px] overflow-hidden bg-[#f7f8fa] sm:min-h-[420px]">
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

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 pb-4 sm:px-8 sm:pb-6">
          <p
            aria-live="polite"
            className="min-w-0 truncate rounded-full bg-white/95 px-4 py-2 text-[13px] font-semibold text-[#17253d] shadow-sm"
          >
            {activeSlide.label}
          </p>

          <div className="flex shrink-0 items-center gap-2 rounded-full bg-white/95 p-1 shadow-sm">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={showPrevious}
              className="grid size-9 place-items-center rounded-full border border-[#d9dee7] bg-white text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>

            <div className="flex items-center gap-1.5" aria-label="Choose slide">
              {slides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-5 bg-[#ff5a1f]"
                      : "w-2 bg-[#cbd2dc] hover:bg-[#ff5a1f]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next slide"
              onClick={showNext}
              className="grid size-9 place-items-center rounded-full border border-[#d9dee7] bg-white text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
