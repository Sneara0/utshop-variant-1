"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { getProductSlug, type Product } from "@/data/products";
import { useStore } from "@/components/store/StoreProvider";
import ProductQuickView from "@/components/products/ProductQuickView";

export default function ProductCard({
  product,
  compact = false,
  flat = false,
  demoDiscountPercent,
  autoRotateImages = false,
}: {
  product: Product;
  compact?: boolean;
  flat?: boolean;
  demoDiscountPercent?: number;
  autoRotateImages?: boolean;
}) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const slug = getProductSlug(product.name);
  const productHref = `/product/${slug}`;
  const imageSources = [product.image, ...(product.gallery ?? [])];
  const offerPrice =
    demoDiscountPercent === undefined
      ? undefined
      : Math.round(product.price * (1 - demoDiscountPercent / 100));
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

  useEffect(() => {
    if (!autoRotateImages || imageSources.length <= 1) return;

    const timer = window.setTimeout(() => {
      setActiveImageIndex(
        (index) => (index + 1) % imageSources.length,
      );
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [activeImageIndex, autoRotateImages, imageSources.length]);

  return (
    <article
      className={`group border border-[#e5e9ef] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#ff5a1f]/40 ${
        flat ? "" : "hover:shadow-lg"
      } ${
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
            key={imageSources[activeImageIndex]}
            src={imageSources[activeImageIndex]}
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
          <span
            className={`absolute left-2 top-2 rounded-full bg-[#ff5a1f] px-2.5 py-1 text-[10px] font-bold text-white ${
              flat ? "" : "shadow-sm"
            }`}
          >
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
          className={`absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-white/95 text-[#17253d] transition-colors hover:text-[#ff5a1f] max-sm:right-1.5 max-sm:top-1.5 max-sm:size-7 ${
            flat ? "" : "shadow-sm"
          }`}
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
          className={`absolute right-2 top-[3.25rem] grid size-9 place-items-center rounded-full bg-white/95 text-[#ff5a1f] transition-colors hover:bg-[#ff5a1f] hover:text-white disabled:cursor-not-allowed disabled:text-[#9ca3af] max-sm:right-1.5 max-sm:top-10 max-sm:size-7 ${
            flat ? "" : "shadow-sm"
          }`}
        >
          <ShoppingCart aria-hidden="true" className="size-[18px]" />
        </button>
        <button
          type="button"
          onClick={() => setQuickViewOpen(true)}
          aria-label={`Quick view ${product.name}`}
          className={`absolute bottom-2 left-2 grid size-9 place-items-center rounded-full bg-white/95 text-[#17253d] transition-colors hover:bg-[#ff5a1f] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] max-sm:bottom-1.5 max-sm:left-1.5 max-sm:size-7 ${
            flat ? "" : "shadow-sm"
          }`}
        >
          <Eye aria-hidden="true" className="size-[18px]" />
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
      {offerPrice === undefined ? (
        <p className="mt-2 text-[15px] font-bold text-[#17253d]">
          ৳{product.price.toLocaleString("en-US")}
        </p>
      ) : (
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="sr-only">Was </span>
          <del className="text-[11px] font-medium text-[#94a3b8]">
            ৳{product.price.toLocaleString("en-US")}
          </del>
          <span className="sr-only">Offer price </span>
          <span className="text-[15px] font-bold text-[#ff5a1f]">
            ৳{offerPrice.toLocaleString("en-US")}
          </span>
        </p>
      )}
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
      {quickViewOpen && (
        <ProductQuickView
          product={product}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </article>
  );
}
