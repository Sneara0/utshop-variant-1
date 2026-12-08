import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

export default function PopularProducts() {
  return (
    <section
      aria-labelledby="popular-products-title"
      className="w-full border-t border-[#e8ebf0] bg-[#f7f8fa] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5a1f]">
              Best sellers
            </p>
            <h2
              id="popular-products-title"
              className="mt-2 text-[30px] font-bold tracking-tight text-[#17253d] sm:text-[36px]"
            >
              Popular Products
            </h2>
            <p className="mt-2 max-w-[540px] text-[14px] leading-6 text-[#64748b]">
              Discover customer-favorite tech and everyday essentials. Sample
              prices are for display only.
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
          {products.slice(0, 15).map((product) => (
            <ProductCard key={product.name} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
