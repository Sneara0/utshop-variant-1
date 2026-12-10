import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

const bestSellingProducts = products.filter((product) =>
  product.image.startsWith("/Best%20Selling/"),
);

export default function BestSellingProducts() {
  return (
    <section
      aria-labelledby="best-selling-products-title"
      className="w-full border-t border-[#e8ebf0] bg-[#f7f8fa] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="best-selling-products-title"
              className="text-[30px] font-bold tracking-tight text-[#17253d] sm:text-[36px]"
            >
              Best Selling Products
            </h2>
            <p className="mt-2 max-w-[540px] text-[14px] leading-6 text-[#64748b]">
              Explore our most popular products for work, home, and everyday
              tech.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full bg-[#ff5a1f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e64a1b]"
          >
            View all
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {bestSellingProducts.map((product) => (
            <ProductCard key={product.name} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
