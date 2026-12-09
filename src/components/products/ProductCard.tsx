"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { getProductSlug, type Product } from "@/data/products";
import { useStore } from "@/components/store/StoreProvider";

export default function ProductCard({
  product,
  compact = false,
  demoDiscountPercent,
}: {
  product: Product;
  compact?: boolean;
  demoDiscountPercent?: number;
}) {
  const slug = getProductSlug(product.name);
  const productHref = `/product/${slug}`;
  const {
    cartItems,
    wishlistItems,
    addToCart,
    removeFromCart,
    toggleWishlist,
  } = useStore();
  const isWishlisted = wishlistItems.some(
    (item) => getProductSlug(item.name) === slug,
  );
  const isInCart = cartItems.some((item) => item.slug === slug);

  return (
    <article
      className={`group border border-[#e5e9ef] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#ff5a1f]/40 hover:shadow-lg ${
        compact ? "rounded-xl p-2" : "rounded-2xl p-3"
      }`}
    >
      <div
        className={`relative aspect-square overflow-hidden bg-[#f7f8fa] ${
          compact ? "rounded-lg" : "rounded-xl"
        }`}
      >
        <Link
          href={productHref}
          aria-label={`View ${product.name} details`}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes={
              compact
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            }
            className={`object-contain transition-transform duration-500 group-hover:scale-105 ${
              compact ? "p-2" : "p-3"
            }`}
          />
        </Link>
        {demoDiscountPercent !== undefined && (
          <span className="absolute left-2 top-2 rounded-full bg-[#ff5a1f] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
            {demoDiscountPercent}% OFF
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(slug)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-white/95 text-[#17253d] shadow-sm transition-colors hover:text-[#ff5a1f]"
        >
          <Heart
            className={`size-[18px] ${
              isWishlisted ? "fill-[#ff5a1f] text-[#ff5a1f]" : ""
            }`}
          />
        </button>
        <button
          type="button"
          onClick={() =>
            isInCart ? removeFromCart(slug) : addToCart(slug)
          }
          disabled={!product.inStock && !isInCart}
          aria-label={
            !product.inStock
              ? `${product.name} is out of stock`
              : isInCart
                ? `Remove ${product.name} from cart`
                : `Add ${product.name} to cart`
          }
          aria-pressed={isInCart}
          className="absolute right-2 top-[3.25rem] grid size-9 place-items-center rounded-full bg-white/95 text-[#ff5a1f] shadow-sm transition-colors hover:bg-[#ff5a1f] hover:text-white disabled:cursor-not-allowed disabled:text-[#9ca3af]"
        >
          <ShoppingCart aria-hidden="true" className="size-[18px]" />
        </button>
      </div>
      <p
        className={`font-semibold uppercase tracking-wide text-[#ff5a1f] ${
          compact ? "mt-3 text-[9px]" : "mt-4 text-[11px]"
        }`}
      >
        {product.category}
      </p>
      <h3
        className={`mt-1 font-semibold leading-5 text-[#17253d] ${
          compact ? "min-h-10 text-[13px]" : "min-h-12 text-[15px] leading-6"
        }`}
      >
        <Link href={productHref} className="transition-colors hover:text-[#ff5a1f]">
          {product.name}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] font-bold text-[#17253d]">
        ৳{product.price.toLocaleString("en-US")}
      </p>
      <p
        className={`mt-2 flex items-center gap-1.5 text-[11px] font-medium ${
          product.inStock ? "text-[#15803d]" : "text-[#dc2626]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${
            product.inStock ? "bg-[#16a34a]" : "bg-[#dc2626]"
          }`}
        />
        {product.inStock ? "In stock" : "Out of stock"}
      </p>
      <button
        type="button"
        onClick={() =>
          isInCart ? removeFromCart(slug) : addToCart(slug)
        }
        disabled={!product.inStock && !isInCart}
        aria-label={
          !product.inStock
            ? `${product.name} is out of stock`
            : isInCart
            ? `Remove ${product.name} from cart`
            : `Add ${product.name} to cart`
        }
        aria-pressed={isInCart}
        className={`mt-2 flex h-9 w-full items-center justify-center gap-2 rounded-lg text-[11px] font-semibold text-white transition-colors ${
          !product.inStock
            ? "cursor-not-allowed bg-[#9ca3af]"
            : isInCart
            ? "bg-[#17253d] hover:bg-[#243551]"
            : "bg-[#ff5a1f] hover:bg-[#e64a1b]"
        }`}
      >
        <ShoppingCart className="size-4" aria-hidden="true" />
        {!product.inStock
          ? "Out of stock"
          : isInCart
            ? "Added to cart"
            : "Add to cart"}
      </button>
    </article>
  );
}
