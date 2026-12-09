import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductDetails from "@/components/products/ProductDetails";
import {
  getProductBySlug,
  getProductSlug,
  products,
} from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: getProductSlug(product.name) }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found | UTShop" };
  }

  return {
    title: `${product.name} | UTShop`,
    description: `${product.name} product details, price, and availability at UTShop.`,
  };
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((item) => item.name !== product.name)
    .sort(
      (left, right) =>
        Number(right.department === product.department) -
        Number(left.department === product.department),
    )
    .slice(0, 3);

  return (
    <ProductDetails
      key={product.name}
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex-1 bg-[#f7f8fa]">
          <div
            role="status"
            className="mx-auto max-w-[1180px] px-4 py-10 text-sm text-[#64748b] sm:px-6 lg:px-8"
          >
            Loading product details...
          </div>
        </main>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}
