"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ShoppingCart, X, Zap } from "lucide-react";
import {
  getProductSlug,
  getProductVariantSelections,
  type Product,
  type ProductVariantSelections,
} from "@/data/products";
import { useStore } from "@/components/store/StoreProvider";

export default function ProductQuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const slug = getProductSlug(product.name);
  const titleId = `quick-view-title-${slug}`;
  const { cartItems, addToCart } = useStore();
  const images = [product.image, ...(product.gallery ?? [])];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariants, setSelectedVariants] =
    useState<ProductVariantSelections>(
      () => getProductVariantSelections(product) ?? {},
    );
  const isInCart = cartItems.some(
    (item) =>
      item.slug === slug &&
      JSON.stringify(item.variants) === JSON.stringify(selectedVariants),
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 text-[#17253d] shadow-2xl backdrop:bg-[#17253d]/60"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <button
          type="button"
          aria-label={`Close ${product.name} quick view`}
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-white/95 text-[#17253d] shadow-md transition-colors hover:bg-[#fff1eb] hover:text-[#ff5a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff5a1f]"
        >
          <X aria-hidden="true" className="size-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#f7f8fa] p-3 sm:p-5 md:min-h-[480px]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
              <Image
                src={images[activeImage]}
                alt={`${product.name} product image ${activeImage + 1}`}
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-contain p-6 sm:p-10"
              />
            </div>
            {images.length > 1 && (
              <div
                aria-label={`Image variants of ${product.name}`}
                className="mx-auto mt-3 flex w-max max-w-full gap-2 overflow-x-auto pb-1"
                role="group"
              >
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`Show image variant ${index + 1}`}
                    aria-pressed={activeImage === index}
                    onClick={() => setActiveImage(index)}
                    className={`relative size-12 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-colors sm:size-14 ${
                      activeImage === index
                        ? "border-[#ff5a1f]"
                        : "border-[#e5e9ef] hover:border-[#ff5a1f]/60"
                    }`}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f]">
              {product.category}
            </p>
            <h2
              id={titleId}
              className="mt-2 text-2xl font-bold leading-tight text-[#17253d] sm:text-[30px]"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-sm text-[#64748b]">
              {product.brand === "Other" ? "Brand not specified" : product.brand}
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {product.department}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-2xl font-bold text-[#17253d]">
                ৳{product.price.toLocaleString("en-US")}
              </p>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  product.inStock
                    ? "bg-[#e7f8ef] text-[#15803d]"
                    : "bg-[#fff1f0] text-[#dc2626]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${
                    product.inStock ? "bg-[#16a34a]" : "bg-[#dc2626]"
                  }`}
                />
                {product.inStock ? "In stock" : "Out of stock"}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#64748b]">
              {product.description}
            </p>

            {product.features.length > 0 && (
              <section aria-label="Key features" className="mt-5">
                <h3 className="text-sm font-bold text-[#17253d]">
                  Key features
                </h3>
                <ul className="mt-3 space-y-2">
                  {product.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm leading-5 text-[#475569]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[#15803d]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {product.specifications && product.specifications.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-2">
                {product.specifications.slice(0, 4).map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-lg bg-[#f7f8fa] px-3 py-2"
                  >
                    <dt className="text-[10px] font-medium text-[#64748b]">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-semibold text-[#17253d]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {product.variants?.map((variant) => (
              <fieldset key={variant.name} className="mt-5">
                <legend className="text-sm font-bold text-[#17253d]">
                  {variant.name}
                  <span className="ml-2 font-medium text-[#64748b]">
                    {selectedVariants[variant.name]}
                  </span>
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {variant.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selectedVariants[variant.name] === option}
                      onClick={() =>
                        setSelectedVariants((current) => ({
                          ...current,
                          [variant.name]: option,
                        }))
                      }
                      className={`min-h-10 rounded-lg border px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] ${
                        selectedVariants[variant.name] === option
                          ? "border-[#ff5a1f] bg-[#fff1eb] text-[#d9480f]"
                          : "border-[#dce1e8] text-[#475569] hover:border-[#ff5a1f]/60"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => addToCart(slug, 1, selectedVariants)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#ff5a1f] px-3 text-sm font-bold text-white transition-colors hover:bg-[#e64a1b] disabled:cursor-not-allowed disabled:bg-[#9ca3af]"
              >
                <ShoppingCart aria-hidden="true" className="size-4" />
                {isInCart ? "Add more" : "Add to Cart"}
              </button>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  const params = new URLSearchParams({
                    product: slug,
                    quantity: "1",
                  });
                  if (Object.keys(selectedVariants).length > 0) {
                    params.set("variants", JSON.stringify(selectedVariants));
                  }
                  router.push(`/checkout?${params.toString()}`);
                }}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#17253d] px-3 text-sm font-bold text-white transition-colors hover:bg-[#263b5b] disabled:cursor-not-allowed disabled:bg-[#9ca3af]"
              >
                <Zap aria-hidden="true" className="size-4" />
                Buy Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </dialog>
  );
}
