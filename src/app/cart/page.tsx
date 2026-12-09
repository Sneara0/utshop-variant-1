"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-US")}`;
}

export default function CartPage() {
  const { cartItems, isReady, removeFromCart, setCartQuantity } = useStore();
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const hasUnavailableItems = cartItems.some((item) => !item.product.inStock);

  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff5a1f]">
            Your selection
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#17253d]">
            Shopping cart
          </h1>
          <p className="mt-2 text-sm text-[#64748b]">
            Review your items and update quantities before checkout.
          </p>
        </div>

        {!isReady ? (
          <p role="status" className="rounded-xl bg-white p-6 text-sm text-[#64748b]">
            Loading your cart...
          </p>
        ) : cartItems.length === 0 ? (
          <section className="rounded-2xl border border-[#e5e9ef] bg-white px-5 py-12 text-center sm:py-16">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#fff1eb] text-[#ff5a1f]">
              <ShoppingBag aria-hidden="true" className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-[#17253d]">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748b]">
              Find something you like and add it to your cart. Your selected
              products will stay here for your next visit.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#ff5a1f] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#e64a1b]"
            >
              Browse products <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section aria-label="Cart items" className="space-y-3">
              {cartItems.map(({ product, quantity, slug, variants }) => (
                <article
                  key={`${slug}:${JSON.stringify(variants)}`}
                  className="flex flex-col gap-4 rounded-2xl border border-[#e5e9ef] bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <Link
                    href={`/product/${slug}`}
                    aria-label={`View ${product.name}`}
                    className="relative mx-auto size-28 shrink-0 overflow-hidden rounded-xl bg-[#f7f8fa] sm:mx-0"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="112px"
                      className="object-contain p-2"
                    />
                  </Link>

                  <div className="min-w-0 flex-1 text-center sm:text-left">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#ff5a1f]">
                      {product.category}
                    </p>
                    <Link
                      href={`/product/${slug}`}
                      className="mt-1 block text-sm font-semibold leading-5 text-[#17253d] transition-colors hover:text-[#ff5a1f]"
                    >
                      {product.name}
                    </Link>
                    {Object.entries(variants).length > 0 && (
                      <p className="mt-1 text-xs text-[#64748b]">
                        {Object.entries(variants)
                          .map(([name, value]) => `${name}: ${value}`)
                          .join(" · ")}
                      </p>
                    )}
                    <p
                      className={`mt-2 text-xs font-medium ${
                        product.inStock ? "text-[#15803d]" : "text-[#dc2626]"
                      }`}
                    >
                      {product.inStock ? "In stock" : "Currently unavailable"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#edf0f4] pt-3 sm:w-[210px] sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <div className="flex h-10 items-center rounded-lg border border-[#dce1e8]">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        disabled={quantity <= 1 || !product.inStock}
                        onClick={() =>
                          setCartQuantity(slug, quantity - 1, variants)
                        }
                        className="grid size-9 place-items-center text-[#475569] transition-colors hover:text-[#ff5a1f] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus aria-hidden="true" className="size-4" />
                      </button>
                      <output
                        aria-label={`${quantity} items`}
                        className="min-w-8 text-center text-sm font-semibold text-[#17253d]"
                      >
                        {quantity}
                      </output>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        disabled={quantity >= 99 || !product.inStock}
                        onClick={() =>
                          setCartQuantity(slug, quantity + 1, variants)
                        }
                        className="grid size-9 place-items-center text-[#475569] transition-colors hover:text-[#ff5a1f] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-bold text-[#17253d]">
                        {formatPrice(product.price * quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(slug, variants)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="grid size-9 place-items-center rounded-lg text-[#64748b] transition-colors hover:bg-[#fff1eb] hover:text-[#dc2626]"
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="rounded-2xl border border-[#e5e9ef] bg-white p-5 sm:p-6 lg:sticky lg:top-40">
              <h2 className="text-base font-bold text-[#17253d]">
                Cart summary
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4 text-[#64748b]">
                  <dt>Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</dt>
                  <dd className="font-semibold text-[#17253d]">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 text-[#64748b]">
                  <dt>Delivery fee</dt>
                  <dd className="font-semibold text-[#17253d]">
                    Calculated at checkout
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#edf0f4] pt-3 font-bold text-[#17253d]">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
              </dl>
              {hasUnavailableItems && (
                <p className="mt-4 rounded-lg bg-[#fff1f1] px-3 py-2 text-xs leading-5 text-[#b91c1c]">
                  Remove unavailable products to continue to checkout.
                </p>
              )}
              <Link
                href="/checkout?cart=1"
                aria-disabled={hasUnavailableItems}
                onClick={(event) => {
                  if (hasUnavailableItems) event.preventDefault();
                }}
                className={`mt-5 flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-bold text-white transition-colors ${
                  hasUnavailableItems
                    ? "cursor-not-allowed bg-[#9ca3af]"
                    : "bg-[#ff5a1f] hover:bg-[#e64a1b]"
                }`}
              >
                Proceed to checkout <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/products"
                className="mt-4 flex min-h-10 items-center justify-center text-xs font-semibold text-[#64748b] transition-colors hover:text-[#ff5a1f]"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
