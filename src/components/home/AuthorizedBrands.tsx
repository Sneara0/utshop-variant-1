"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";

const brands = [
  { name: "Orvibo", logo: "/brands/orvibo.svg" },
  { name: "UTIM", logo: "/brands/utim.svg" },
  { name: "Babson", logo: "/brands/babson.svg" },
  { name: "Inbertec", logo: "/brands/inbertec.svg" },
  { name: "Emeet", logo: "/brands/emeet.svg" },
];

const positions = [-2, -1, 0, 1, 2];

export default function AuthorizedBrands() {
  const [activeIndex, setActiveIndex] = useState(1);
  const carouselRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items =
      carouselRef.current?.querySelectorAll<HTMLElement>("[data-brand-motion]");
    if (!items?.length) return;

    const animation = gsap.fromTo(
      items,
      { autoAlpha: 0, x: directionRef.current * 18 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.35,
        ease: "power2.out",
        stagger: 0.045,
        clearProps: "transform,opacity,visibility",
      },
    );

    return () => {
      animation.kill();
    };
  }, [activeIndex]);

  const move = (direction: -1 | 1) => {
    directionRef.current = direction;
    setActiveIndex(
      (current) => (current + direction + brands.length) % brands.length,
    );
  };

  const selectBrand = (index: number) => {
    const forwardDistance = (index - activeIndex + brands.length) % brands.length;
    directionRef.current =
      forwardDistance <= brands.length / 2 ? 1 : -1;
    setActiveIndex(index);
  };

  return (
    <section
      aria-labelledby="authorized-brands-title"
      className="w-full border-t border-[#e8ebf0] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff5a1f]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#ff5a1f]" />
              Trusted technology partners
            </p>
            <h2
              id="authorized-brands-title"
              className="mt-1 text-[27px] font-bold tracking-tight text-[#17253d] sm:text-[32px]"
            >
              Authorized Brands
            </h2>
          </div>
        
        </div>

        <div
          aria-label="Authorized brand carousel"
          aria-roledescription="carousel"
          className="relative overflow-hidden border-y border-[#e5e9ef] px-10 py-4 sm:px-14 sm:py-6"
          role="group"
        >
          <button
            type="button"
            aria-label="Previous brand"
            onClick={() => move(-1)}
            className="absolute left-1 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-[#dce2e9] text-[#64748b] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] sm:left-2 sm:size-10"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>

          <div
            ref={carouselRef}
            className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-4"
          >
            {positions.map((position) => {
              const index =
                (activeIndex + position + brands.length) % brands.length;
              const brand = brands[index];
              const isActive = position === 0;
              const isOuter = Math.abs(position) === 2;

              return (
                <button
                  key={`${brand.name}-${position}`}
                  type="button"
                  aria-label={`Select ${brand.name}`}
                  aria-pressed={isActive}
                  onClick={() => selectBrand(index)}
                  className={`flex min-h-[148px] min-w-0 flex-col items-center justify-center px-1 py-3 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] sm:min-h-[188px] sm:px-2 ${
                    isOuter ? "hidden sm:flex" : ""
                  } ${
                    isActive
                      ? "scale-[1.08]"
                      : "opacity-80 hover:scale-105 hover:opacity-100"
                  }`}
                >
                  <span
                    data-brand-motion
                    className="flex w-full flex-col items-center"
                  >
                    <span className="flex h-14 w-full items-center justify-center px-1 sm:h-[84px]">
                      <Image
                        src={brand.logo}
                        alt=""
                        width={220}
                        height={100}
                        className="h-12 w-full max-w-[156px] object-contain sm:h-14 sm:max-w-[184px]"
                      />
                    </span>
                    <span
                      className={`mt-2 text-[12px] font-semibold transition-colors sm:text-sm ${
                        isActive ? "text-[#ff5a1f]" : "text-[#17253d]"
                      }`}
                    >
                      {brand.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-0.5 rounded-full transition-all duration-300 ${
                        isActive ? "w-7 bg-[#ff5a1f]" : "w-0 bg-transparent"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next brand"
            onClick={() => move(1)}
            className="absolute right-1 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-[#dce2e9] text-[#64748b] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] sm:right-2 sm:size-10"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
