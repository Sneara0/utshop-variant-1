import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CartCheckout from "@/components/checkout/CartCheckout";
import {
  getProductBySlug,
  getProductSlug,
  getProductVariantSelections,
} from "@/data/products";

type CheckoutPageProps = {
  searchParams: Promise<{
    product?: string | string[];
    quantity?: string | string[];
    cart?: string | string[];
    variants?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "Checkout | UTShop",
  description: "Review your order and enter delivery details.",
};

function CheckoutNotice({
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
          <p className="mt-3 text-sm leading-6 text-[#64748b]">
            {description}
          </p>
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

async function CheckoutPageContent({ searchParams }: CheckoutPageProps) {
  const {
    product: productParam,
    quantity: quantityParam,
    cart: cartParam,
    variants: variantsParam,
  } = await searchParams;

  if (cartParam === "1") {
    return <CartCheckout />;
  }

  if (typeof productParam !== "string") {
    return (
      <CheckoutNotice
        title="Your checkout is empty"
        description="Choose a product before continuing to checkout."
        href="/products"
        linkLabel="Browse products"
      />
    );
  }

  const product = getProductBySlug(productParam);
  if (!product) notFound();

  let requestedVariants: unknown;
  if (variantsParam !== undefined) {
    if (typeof variantsParam !== "string") {
      return (
        <CheckoutNotice
          title="Invalid product options"
          description="Please return to the product and choose valid options."
          href={`/product/${getProductSlug(product.name)}`}
          linkLabel="Return to product"
        />
      );
    }

    try {
      requestedVariants = JSON.parse(variantsParam);
    } catch {
      return (
        <CheckoutNotice
          title="Invalid product options"
          description="Please return to the product and choose valid options."
          href={`/product/${getProductSlug(product.name)}`}
          linkLabel="Return to product"
        />
      );
    }
  }
  const variantSelections = getProductVariantSelections(
    product,
    requestedVariants,
  );
  if (!variantSelections) {
    return (
      <CheckoutNotice
        title="Invalid product options"
        description="Please return to the product and choose valid options."
        href={`/product/${getProductSlug(product.name)}`}
        linkLabel="Return to product"
      />
    );
  }

  if (
    (quantityParam !== undefined && typeof quantityParam !== "string") ||
    (typeof quantityParam === "string" &&
      (!/^[1-9]\d*$/.test(quantityParam) ||
        Number(quantityParam) > 99))
  ) {
    return (
      <CheckoutNotice
        title="Invalid quantity"
        description="Please return to the product page and select a valid quantity."
        href={`/product/${getProductSlug(product.name)}`}
        linkLabel="Return to product"
      />
    );
  }

  if (!product.inStock) {
    return (
      <CheckoutNotice
        title="This product is out of stock"
        description="It is currently unavailable for checkout."
        href={`/product/${getProductSlug(product.name)}`}
        linkLabel="Return to product"
      />
    );
  }

  return (
    <CheckoutForm
      items={[
        {
          product,
          quantity: quantityParam === undefined ? 1 : Number(quantityParam),
          variants: variantSelections,
        },
      ]}
      backHref={`/product/${getProductSlug(product.name)}`}
      backLabel="Back to product"
    />
  );
}

export default function CheckoutPage(props: CheckoutPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex-1 bg-[#f7f8fa]">
          <div
            role="status"
            className="mx-auto max-w-[1180px] px-4 py-10 text-sm text-[#64748b] sm:px-6 lg:px-8"
          >
            Preparing checkout...
          </div>
        </main>
      }
    >
      <CheckoutPageContent searchParams={props.searchParams} />
    </Suspense>
  );
}
