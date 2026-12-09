"use client";

import Link from "next/link";
import { useStore } from "@/components/store/StoreProvider";
import CheckoutForm from "@/components/checkout/CheckoutForm";

function CartCheckoutNotice({
  title,
  description,
  href,
  linkLabel,
}: {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-xl rounded-2xl border border-[#e5e9ef] bg-white p-6 text-center sm:p-10">
          <h1 className="text-2xl font-bold text-[#17253d]">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-[#64748b]">{description}</p>
          <Link
            href={href}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#ff5a1f] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#e64a1b]"
          >
            {linkLabel}
          </Link>
        </section>
      </div>
    </main>
  );
}

export default function CartCheckout() {
  const { cartItems, isReady } = useStore();

  if (!isReady) {
    return (
      <main className="flex-1 bg-[#f7f8fa]">
        <p role="status" className="mx-auto max-w-[1180px] px-4 py-10 text-sm text-[#64748b] sm:px-6 lg:px-8">
          Preparing checkout...
        </p>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <CartCheckoutNotice
        title="Your checkout is empty"
        description="Add products to your cart before continuing to checkout."
        href="/products"
        linkLabel="Browse products"
      />
    );
  }

  if (cartItems.some((item) => !item.product.inStock)) {
    return (
      <CartCheckoutNotice
        title="Some products are unavailable"
        description="Return to your cart and remove unavailable products before checkout."
        href="/cart"
        linkLabel="Review cart"
      />
    );
  }

  return (
    <CheckoutForm
      items={cartItems}
      backHref="/cart"
      backLabel="Back to cart"
    />
  );
}
