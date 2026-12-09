"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type PointerEvent } from "react";
import { getProductSlug, type Product } from "@/data/products";
import { useStore } from "@/components/store/StoreProvider";

type ProductDetailsProps = {
  product: Product;
  relatedProducts: Product[];
};

type InformationSection = "specifications" | "description" | "reviews";

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-US")}`;
}

export default function ProductDetails({
  product,
  relatedProducts,
}: ProductDetailsProps) {
  const images = [product.image, ...(product.gallery ?? [])];
  const router = useRouter();
  const [activeImage, setActiveImage] = useState(0);
  const [activeSection, setActiveSection] =
    useState<InformationSection>("specifications");
  const [quantity, setQuantity] = useState(1);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const { cartItems, addToCart } = useStore();
  const slug = getProductSlug(product.name);
  const isInCart = cartItems.some((item) => item.slug === slug);

  const facts = [
    { label: "Brand", value: product.brand === "Other" ? "Not specified" : product.brand },
    { label: "Category", value: product.category },
    { label: "Department", value: product.department },
    { label: "Availability", value: product.inStock ? "In stock" : "Out of stock" },
  ];
  const specifications = [
    { label: "Product", value: product.name },
    ...facts,
    ...(product.specifications ?? []),
    { label: "Price", value: formatPrice(product.price) },
  ];

  const changeImage = (direction: -1 | 1) => {
    setIsImageZoomed(false);
    setActiveImage(
      (current) => (current + direction + images.length) % images.length,
    );
  };

  const updateZoomOrigin = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(min-width: 1024px)").matches
    ) {
      return;
    }
    if (event.target instanceof Element && event.target.closest("button")) {
      setIsImageZoomed(false);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: Math.max(
        0,
        Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100),
      ),
      y: Math.max(
        0,
        Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100),
      ),
    });
    setIsImageZoomed(true);
  };

  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#64748b]"
        >
          <Link href="/" className="transition-colors hover:text-[#ff5a1f]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/products"
            className="transition-colors hover:text-[#ff5a1f]"
          >
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#17253d]">
            {product.name}
          </span>
        </nav>

        <section
          aria-labelledby="product-title"
          className="rounded-2xl border border-[#e5e9ef] bg-white p-4 sm:p-6 lg:p-7"
        >
          <div className="grid gap-7 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0 lg:relative lg:z-20">
              <div
                onPointerEnter={updateZoomOrigin}
                onPointerMove={updateZoomOrigin}
                onPointerLeave={() => setIsImageZoomed(false)}
                className="relative aspect-square overflow-hidden rounded-xl border border-[#eef0f3] bg-white"
              >
                <Image
                  src={images[activeImage]}
                  alt={`${product.name} product image ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 540px"
                  className="cursor-zoom-in object-contain p-6 sm:p-10"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={`Previous image of ${product.name}`}
                      onClick={() => changeImage(-1)}
                      className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-[#e5e9ef] bg-white/95 text-[#17253d] shadow-sm transition-colors hover:text-[#ff5a1f]"
                    >
                      <ChevronLeft aria-hidden="true" className="size-5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Next image of ${product.name}`}
                      onClick={() => changeImage(1)}
                      className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-[#e5e9ef] bg-white/95 text-[#17253d] shadow-sm transition-colors hover:text-[#ff5a1f]"
                    >
                      <ChevronRight aria-hidden="true" className="size-5" />
                    </button>
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#17253d]/75 px-3 py-1 text-[11px] font-medium text-white">
                      {activeImage + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>

              {isImageZoomed && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full top-0 z-30 ml-4 hidden aspect-square w-[min(42vw,540px)] overflow-hidden rounded-xl border border-[#e5e9ef] bg-white shadow-xl lg:block"
                >
                  <Image
                    src={images[activeImage]}
                    alt=""
                    fill
                    sizes="(max-width: 1280px) 42vw, 540px"
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: "scale(1.8)",
                    }}
                    className="object-contain p-6 transition-transform duration-100 ease-out sm:p-10"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#17253d]/80 px-2.5 py-1 text-[10px] font-semibold text-white">
                    Zoomed view
                  </span>
                </div>
              )}

              {images.length > 1 && (
                <div
                  aria-label="Product images"
                  className="mt-4 flex gap-3 overflow-x-auto pb-1"
                  role="group"
                >
                  {images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={activeImage === index}
                      onClick={() => {
                        setIsImageZoomed(false);
                        setActiveImage(index);
                      }}
                      className={`relative size-[76px] shrink-0 overflow-hidden rounded-lg border bg-white transition-colors sm:size-[88px] ${
                        activeImage === index
                          ? "border-[#ff5a1f]"
                          : "border-[#e5e9ef] hover:border-[#ff5a1f]/60"
                      }`}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="88px"
                        className="object-contain p-2"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f]">
                {product.category}
              </p>
              <h1
                id="product-title"
                className="mt-2 text-2xl font-bold leading-tight text-[#17253d] sm:text-[30px]"
              >
                {product.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
                <span className="inline-flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      aria-hidden="true"
                      className="size-3.5 text-[#cbd5e1]"
                    />
                  ))}
                </span>
                <a
                  href="#product-information"
                  onClick={() => setActiveSection("reviews")}
                  className="transition-colors hover:text-[#ff5a1f]"
                >
                  No reviews yet
                </a>
                <span aria-hidden="true">·</span>
                <span>{product.brand}</span>
              </div>

              <div className="mt-5 rounded-xl border border-[#b8ead6] bg-[#effaf5] p-4">
                <p className="text-xs font-medium text-[#477463]">Price</p>
                <p className="mt-1 text-2xl font-bold text-[#087f5b]">
                  {formatPrice(product.price)}
                </p>
              </div>

              <p
                className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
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
              </p>

              <div className="mt-4 rounded-xl bg-[#f7f8fa] px-4 py-3">
                <p className="text-[11px] text-[#64748b]">Brand</p>
                <p className="mt-1 text-sm font-semibold text-[#17253d]">
                  {product.brand === "Other" ? "Not specified" : product.brand}
                </p>
              </div>

              <section
                aria-labelledby="product-features-title"
                className="mt-4 rounded-xl border border-[#e5e9ef] p-4"
              >
                <h2
                  id="product-features-title"
                  className="text-sm font-bold text-[#17253d]"
                >
                  Key Features
                </h2>
                <ul className="mt-3 space-y-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 rounded-lg bg-[#f7f8fa] px-3 py-2.5 text-xs text-[#475569]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 size-1.5 shrink-0 rounded-full bg-[#ff9a00]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-5 grid grid-cols-2 items-center gap-2 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] sm:gap-3">
                <div
                  aria-label="Quantity"
                  className="col-span-2 flex h-11 w-full items-center justify-center rounded-lg border border-[#dce1e8] sm:col-span-1 sm:w-auto sm:justify-start"
                  role="group"
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1 || !product.inStock}
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    className="grid h-full w-10 place-items-center text-[#475569] transition-colors hover:text-[#ff5a1f] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus aria-hidden="true" className="size-4" />
                  </button>
                  <output
                    aria-live="polite"
                    className="min-w-9 text-center text-sm font-semibold text-[#17253d]"
                  >
                    {quantity}
                  </output>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= 99 || !product.inStock}
                    onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                    className="grid h-full w-10 place-items-center text-[#475569] transition-colors hover:text-[#ff5a1f] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus aria-hidden="true" className="size-4" />
                  </button>
                </div>
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => addToCart(slug, quantity)}
                  className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg px-2 text-xs font-semibold text-white transition-colors sm:px-4 sm:text-sm ${
                    !product.inStock
                      ? "cursor-not-allowed bg-[#9ca3af]"
                      : isInCart
                        ? "bg-[#15803d]"
                        : "bg-[#ff5a1f] hover:bg-[#e64a1b]"
                  }`}
                >
                  <ShoppingCart aria-hidden="true" className="size-4" />
                  {!product.inStock
                    ? "Out of stock"
                    : isInCart
                      ? "Add more to cart"
                      : "Add to Cart"}
                </button>
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => {
                    const params = new URLSearchParams({
                      product: slug,
                      quantity: String(quantity),
                    });
                    router.push(`/checkout?${params.toString()}`);
                  }}
                  className="flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#17253d] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#263b5b] disabled:cursor-not-allowed disabled:bg-[#9ca3af] sm:gap-2 sm:px-4 sm:text-sm"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.9fr)]">
          <section
            id="product-information"
            aria-label="Product information"
            className="overflow-hidden rounded-2xl border border-[#e5e9ef] bg-white"
          >
            <div
              aria-label="Product information sections"
              className="grid grid-cols-3 border-b border-[#e5e9ef]"
              role="group"
            >
              {(
                [
                  ["specifications", "Specifications"],
                  ["description", "Description"],
                  ["reviews", "Reviews (0)"],
                ] as const
              ).map(([section, label]) => (
                <button
                  key={section}
                  type="button"
                  aria-pressed={activeSection === section}
                  onClick={() => setActiveSection(section)}
                  className={`min-h-12 border-b-2 px-2 text-xs font-medium transition-colors sm:text-sm ${
                    activeSection === section
                      ? "border-[#ff5a1f] text-[#ff5a1f]"
                      : "border-transparent text-[#64748b] hover:text-[#17253d]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6">
              {activeSection === "specifications" && (
                <>
                  <h2 className="text-base font-bold text-[#17253d]">
                    Specifications
                  </h2>
                  <dl className="mt-4 divide-y divide-[#e5e9ef] overflow-hidden rounded-lg border border-[#e5e9ef]">
                    {specifications.map(({ label, value }) => (
                      <div
                        key={label}
                        className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] text-xs sm:text-sm"
                      >
                        <dt className="bg-[#f7f8fa] px-3 py-3 font-semibold text-[#17253d] sm:px-4">
                          {label}
                        </dt>
                        <dd className="px-3 py-3 text-[#475569] sm:px-4">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {!product.specifications?.length && (
                    <p className="mt-4 text-xs leading-5 text-[#64748b]">
                      Additional model-specific technical specifications are
                      not available for this listing yet.
                    </p>
                  )}
                </>
              )}

              {activeSection === "description" && (
                <>
                  <h2 className="text-base font-bold text-[#17253d]">
                    Description
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#475569]">
                    {product.description}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#475569]">
                    More detailed product information will be added when it has
                    been verified.
                  </p>
                </>
              )}

              {activeSection === "reviews" && (
                <>
                  <h2 className="text-base font-bold text-[#17253d]">
                    Customer reviews
                  </h2>
                  <div className="mt-4 rounded-xl border border-[#e5e9ef] bg-[#f7f8fa] px-4 py-10 text-center">
                    <Star
                      aria-hidden="true"
                      className="mx-auto size-7 text-[#ffb84d]"
                    />
                    <p className="mt-3 text-sm font-semibold text-[#17253d]">
                      No reviews yet
                    </p>
                    <p className="mt-1 text-xs text-[#64748b]">
                      Customer reviews are not available for this product yet.
                    </p>
                  </div>
                </>
              )}
            </div>
          </section>

          <aside
            aria-labelledby="related-products-title"
            className="rounded-2xl border border-[#e5e9ef] bg-white p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2
                id="related-products-title"
                className="text-sm font-bold text-[#17253d]"
              >
                Related Products
              </h2>
              <Link
                href="/products"
                className="shrink-0 text-[11px] font-semibold text-[#ff5a1f] hover:text-[#e64a1b]"
              >
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.name}
                  href={`/product/${getProductSlug(relatedProduct.name)}`}
                  className="flex items-center gap-3 rounded-xl border border-[#e5e9ef] p-2.5 transition-colors hover:border-[#ff5a1f]/50"
                >
                  <span className="relative size-[72px] shrink-0 overflow-hidden rounded-lg bg-[#f7f8fa]">
                    <Image
                      src={relatedProduct.image}
                      alt=""
                      fill
                      sizes="72px"
                      className="object-contain p-2"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 block text-xs font-semibold leading-5 text-[#17253d]">
                      {relatedProduct.name}
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#ff5a1f]">
                      {formatPrice(relatedProduct.price)}
                    </span>
                    <span
                      className={`mt-1 block text-[10px] ${
                        relatedProduct.inStock
                          ? "text-[#15803d]"
                          : "text-[#dc2626]"
                      }`}
                    >
                      {relatedProduct.inStock ? "In stock" : "Out of stock"}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
