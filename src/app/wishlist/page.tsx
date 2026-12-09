"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { useStore } from "@/components/store/StoreProvider";

export default function WishlistPage() {
  const { isReady, wishlistItems } = useStore();

  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f]">
            Saved for later
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#17253d]">
            My wishlist
          </h1>
          <p className="mt-2 text-sm text-[#64748b]">
            Keep the products you love together in one place.
          </p>
        </div>

        {!isReady ? (
          <p role="status" className="rounded-xl bg-white p-6 text-sm text-[#64748b]">
            Loading your wishlist...
          </p>
        ) : wishlistItems.length === 0 ? (
          <section className="rounded-2xl border border-[#e5e9ef] bg-white px-5 py-12 text-center sm:py-16">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#fff1eb] text-[#ff5a1f]">
              <Heart aria-hidden="true" className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-[#17253d]">
              Your wishlist is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748b]">
              Tap the heart on a product to save it here and come back to it
              whenever you like.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#ff5a1f] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#e64a1b]"
            >
              Browse products <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </section>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {wishlistItems.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
