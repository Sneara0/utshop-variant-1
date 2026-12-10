"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSlider() {
  return (
    <section
      aria-label="Featured promotions"
      className="w-full py-3 sm:py-4"
    >
      <div className="mx-3 grid grid-cols-2 gap-2 sm:mx-6 sm:gap-3 lg:mx-8 lg:h-[290px] lg:grid-cols-[2fr_1fr_1fr]">
        <Link
          href="/products"
          aria-label="Shop smart home and office products"
          className="group relative col-span-2 min-h-[230px] overflow-hidden rounded-xl bg-[#dfe5e7] sm:min-h-[280px] lg:col-span-1 lg:min-h-0 lg:rounded-none"
        >
          <Image
            src="/hero/image.png"
            alt="ORVIBO smart home and office Bluetooth speaker"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />
        </Link>

        <Link
          href="/products"
          aria-label="Shop smart pet care"
          className="group relative min-h-[180px] overflow-hidden rounded-xl bg-[#d8dde0] sm:min-h-[220px] lg:min-h-0 lg:rounded-none"
        >
          <Image
            src="/hero/pet-water-fountain.png"
            alt="Rechargeable wireless pet water fountain"
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-3 right-3 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-white sm:bottom-4 sm:left-4 sm:right-4 sm:text-[13px]">
            Smart pet care
          </p>
        </Link>

        <div className="grid h-[180px] grid-cols-1 grid-rows-2 gap-2 sm:col-span-1 sm:h-[220px] sm:gap-3 lg:col-span-1 lg:h-full">
          <Link
            href="/products"
            aria-label="Shop PC components"
            className="group relative min-h-0 overflow-hidden rounded-xl bg-[#eef0f2] lg:rounded-none"
          >
            <Image
              src="/imges/1758706492-PC-Component.jpg"
              alt="PC components including motherboard, processor and computer hardware"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
            <p className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-bold uppercase tracking-[0.08em] text-white sm:right-5 sm:text-[22px]">
              PC Components
            </p>
          </Link>

          <Link
            href="/products"
            aria-label="Shop headphones"
            className="group relative min-h-0 overflow-hidden rounded-xl bg-[#eef0f2] lg:rounded-none"
          >
            <Image
              src="/hero/headphones-tech.jpg"
              alt="Wireless headphones"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
            <p className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold uppercase tracking-[0.08em] text-white sm:right-5 sm:text-[20px]">
              For everyone
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
