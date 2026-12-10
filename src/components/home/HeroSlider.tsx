"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/new%20arrivals/1775551343-EMEET_SmartCam_S600L__1_.webp",
    alt: "EMEET SmartCam S600L smart camera",
    label: "Smart video",
    eyebrow: "Clearer conversations",
    title: "Meet with confidence.",
    description:
      "A premium smart camera designed for sharp, professional video calls and modern workspaces.",
  },
  {
    src: "/Best%20Selling/Dell-EMC-PowerEdge-T440-Tower-Server.webp",
    alt: "Dell EMC PowerEdge T440 tower server",
    label: "Business server",
    eyebrow: "Reliable infrastructure",
    title: "Power your business.",
    description:
      "Dependable server technology built for growing teams, critical workloads, and everyday operations.",
  },
  {
    src: "/Best%20Selling/1761472044-EMEET_GeniusCall_HS50__1_.webp",
    alt: "EMEET GeniusCall HS50 headset",
    label: "Office audio",
    eyebrow: "Hear every detail",
    title: "Work without distractions.",
    description:
      "A comfortable office headset with clear audio and noise-cancelling performance for productive calls.",
  },
  {
    src: "/Featured%20categories/1782285698-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__3_.jpeg",
    alt: "Kalobee GW13 Pro smart watch close-up",
    label: "Wearable tech",
    eyebrow: "Everyday intelligence",
    title: "Stay in sync.",
    description:
      "A stylish smart watch for calls, fitness tracking, and staying connected throughout your day.",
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
      <div className="relative min-h-[420px] overflow-hidden bg-[#eef1f5] sm:min-h-[500px] xl:h-[min(65vh,620px)] xl:min-h-[420px]">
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
            priority
            className="object-contain object-right p-5 sm:p-10 lg:p-14"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#09111f]/90 via-[#09111f]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09111f]/55 via-transparent to-[#09111f]/10" />

        <div
          aria-live="polite"
          className="absolute inset-x-0 bottom-0 px-6 pb-20 pt-32 text-white sm:px-10 sm:pb-24 lg:px-[8%] lg:pb-28"
        >
          <div className="max-w-[590px]">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff7a45] sm:text-[12px]">
              {activeSlide.eyebrow}
            </p>
            <h1 className="text-[34px] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[52px] lg:text-[64px]">
              {activeSlide.title}
            </h1>
            <p className="mt-4 hidden max-w-[520px] text-[14px] leading-6 text-white/80 sm:block sm:text-[16px] sm:leading-7">
              {activeSlide.description}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-[#ff5a1f] px-5 py-3 text-[13px] font-bold text-white shadow-[0_10px_30px_rgba(255,90,31,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#e64a1b] sm:px-6 sm:text-[14px]"
              >
                Shop 
               
              </Link>
              <span className="hidden text-[12px] font-semibold text-white/70 sm:inline">
                {activeSlide.label}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={showPrevious}
          className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/20 text-white shadow-lg backdrop-blur-md transition-all hover:border-white/60 hover:bg-white hover:text-[#17253d] sm:left-6 sm:size-12"
        >
          <ChevronLeft aria-hidden="true" className="size-4 sm:size-5" />
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={showNext}
          className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/20 text-white shadow-lg backdrop-blur-md transition-all hover:border-white/60 hover:bg-white hover:text-[#17253d] sm:right-6 sm:size-12"
        >
          <ChevronRight aria-hidden="true" className="size-4 sm:size-5" />
        </button>

        <div
          aria-label="Choose a hero slide"
          className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-7"
          role="group"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show slide ${index + 1}: ${slide.label}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-1.5 rounded-full transition-all ${
                activeIndex === index
                  ? "w-8 bg-[#ff5a1f]"
                  : "w-1.5 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
