import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SmartHomeBanner() {
  return (
    <section
      aria-label="ORVIBO smart home and office"
      className="w-full bg-[#f7f8fa] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <Link
          href="/products"
          className="group relative block overflow-hidden rounded-2xl bg-[#17122b]"
        >
          <Image
            src="/banners/orvibo-smart-home-office.png"
            alt="ORVIBO smart home and office"
            width={1232}
            height={347}
            sizes="(max-width: 1320px) 100vw, 1264px"
            priority={false}
            className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090611]/35 via-transparent to-transparent" />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#17253d] shadow-lg backdrop-blur transition-colors group-hover:bg-[#ff5a1f] group-hover:text-white sm:bottom-7 sm:left-7 sm:text-sm">
            Explore smart home
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
